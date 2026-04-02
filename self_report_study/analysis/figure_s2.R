library(tidyverse)
library(lme4)
library(patchwork)

setwd("") # Ensure csv files are in correct directory

make_task_plot_goal_obs <- function(csv_file,
                                    subject_col,
                                    progress_col,
                                    pleasure_col,
                                    goal_col,
                                    x_label,
                                    task_label,
                                    n_bins) {
  
  # -----------------------------
  # Read and prep data
  # -----------------------------
  dat <- readr::read_csv(csv_file) %>%
    transmute(
      subject  = factor({{ subject_col }}),
      progress = {{ progress_col }},
      pleasure = {{ pleasure_col }},
      goal     = factor({{ goal_col }})
    ) %>%
    # Identify first vs later observations within each goal
    group_by(subject, goal) %>%
    mutate(obs_number = row_number(),
           obs_type   = if_else(obs_number == 1, "related", "unrelated")) %>%
    ungroup()
  
  # -----------------------------
  # Fit LME with interaction for obs_type
  # -----------------------------
  lmm <- lmer(
    pleasure ~ progress * obs_type + (progress | subject),
    data = dat
  )
  
  # -----------------------------
  # Quantile binning for plotting
  # -----------------------------
  dat_binned <- dat %>%
    group_by(subject, obs_type) %>%
    mutate(progress_bin = ntile(progress, n_bins)) %>%
    ungroup()
  
  # Per-subject binned means (points)
  plot_points <- dat_binned %>%
    group_by(subject, obs_type, progress_bin) %>%
    summarise(
      mean_pleasure = mean(pleasure, na.rm = TRUE),
      mean_progress = mean(progress, na.rm = TRUE),
      .groups = "drop"
    )
  
  # -----------------------------
  # Fixed-effect predictions + CI
  # -----------------------------
  prog_min <- min(dat$progress, na.rm = TRUE)
  prog_max <- max(dat$progress, na.rm = TRUE)
  
  pred_grid <- expand.grid(
    progress = seq(prog_min, prog_max, length.out = 200),
    obs_type = c("related", "unrelated")
  )
  
  preds <- predict(
    lmm,
    newdata = pred_grid,
    re.form = NA,   # population-level
    se.fit = TRUE
  )
  
  pred_df <- pred_grid %>%
    mutate(
      fit   = preds$fit,
      se    = preds$se.fit,
      lower = fit - 1.96 * se,
      upper = fit + 1.96 * se
    )
  
  # -----------------------------
  # Plot
  # -----------------------------
  ggplot() +
    # ribbon
    geom_ribbon(
      data = pred_df,
      aes(x = progress, ymin = lower, ymax = upper, fill = obs_type),
      alpha = 0.25
    ) +
    # line
    geom_line(
      data = pred_df,
      aes(x = progress, y = fit, color = obs_type),
      linewidth = 0.8
    ) +
    # points
    geom_point(
      data = plot_points,
      aes(x = mean_progress, y = mean_pleasure, shape = obs_type, color = obs_type),
      alpha = 0.2,
      size = 0.6
    ) +
    scale_color_manual(values = c("related" = "#0072B2", "unrelated" = "#D55E00")) +
    scale_fill_manual(values  = c("related" = "#0072B2", "unrelated" = "#D55E00")) +
    scale_shape_manual(values = c("related" = 16, "unrelated" = 17)) +
    labs(
      title = task_label,
      x = x_label,
      y = "Momentary task pleasure (z-scored)"
    ) +
    theme_classic(base_size = 7)
}

selfReport_related_init <- make_task_plot_goal_obs(
  csv_file     = "data_9_init.csv",
  subject_col  = sjId,
  progress_col = progress,
  pleasure_col = z_pleasure,
  goal_col     = goalId,
  x_label      = "Self-reported progress",
  task_label   = "Initial",
  n_bins       = 20
)

selfReport_related_rep <- make_task_plot_goal_obs(
  csv_file     = "data_9_rep.csv",
  subject_col  = sjId,
  progress_col = progress,
  pleasure_col = z_pleasure,
  goal_col     = goalId,
  x_label      = "Self-reported progress",
  task_label   = "Replication",
  n_bins       = 20
)

final_figure <- selfReport_related_init +selfReport_related_rep +
  plot_layout(ncol = 2) +
  plot_annotation(tag_levels = "a") &
  theme(
    plot.tag = element_text(face = "bold", size = 9),
    # place tag inside panel, top-left
    plot.tag.position = "topleft",
    plot.tag.just = c(0, 1),  # 0 = left, 1 = top
    plot.title = element_text(hjust = 0.5), 
    plot.title.position = "plot"
  )

final_figure
