library(tidyverse)
library(lme4)
library(patchwork)

setwd("~/Documents/PhD/Project1")

make_task_plot <- function(csv_file,
                           subject_col,
                           progress_col,
                           pleasure_col,
                           x_label,
                           task_label,
                           n_bins) {
  
  # -----------------------------
  # Read and prep data
  # -----------------------------
  dat <- readr::read_csv(csv_file) %>%
    transmute(
      subject   = factor({{ subject_col }}),
      progress  = {{ progress_col }},
      pleasure = {{ pleasure_col }}
    )
  
  # Determine progress range for THIS task
  prog_min <- min(dat$progress, na.rm = TRUE)
  prog_max <- max(dat$progress, na.rm = TRUE)
  
  # -----------------------------
  # Fit LME (trial-level data)
  # -----------------------------
  lmm <- lmer(
    pleasure ~ progress + (progress | subject),
    data = dat
  )
  
  # -----------------------------
  # Quantile binning (for plotting only)
  # -----------------------------
  dat_binned <- dat %>%
    mutate(
      progress_bin = ntile(progress, n_bins)
    )
  
  # Per-subject binned means (points)
  plot_points <- dat_binned %>%
    group_by(subject, progress_bin) %>%
    summarise(
      mean_pleasure = mean(pleasure, na.rm = TRUE),
      mean_progress  = mean(progress, na.rm = TRUE),
      .groups = "drop"
    )
  
  # -----------------------------
  # Fixed-effect predictions + CI
  # -----------------------------
  pred_grid <- tibble(
    progress = seq(prog_min, prog_max, length.out = 200)
  )
  
  preds <- predict(
    lmm,
    newdata = pred_grid,
    re.form = NA,      # population-level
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
    geom_ribbon(
      data = pred_df,
      aes(x = progress, ymin = lower, ymax = upper),
      alpha = 0.25,
      fill = "black"
    ) +
    geom_line(
      data = pred_df,
      aes(x = progress, y = fit),
      linewidth = 0.8,
      color = "black"
    ) +
    geom_point(
      data = plot_points,
      aes(x = mean_progress, y = mean_pleasure),
      alpha = 0.1,
      size = 0.6
    ) +
    labs(
      title = task_label,
      x = x_label,
      y = "Momentary task pleasure (z-scored)"
    ) +
    theme_classic(base_size = 7)
}

sum_init <- make_task_plot(
  csv_file     = "dual-v2/data/mixed_data_separate_init.csv",
  subject_col  = sj_ID,
  progress_col = prog_a_l,
  pleasure_col = pleasure_a,
  x_label      = "Progress in sum structure",
  task_label   = "Sum structure",
  n_bins = 20
)
product_init <- make_task_plot(
  csv_file     = "dual-v2/data/mixed_data_separate_init.csv",
  subject_col  = sj_ID,
  progress_col = prog_p_l,
  pleasure_col = pleasure_p,
  x_label      = "Progress in product structure",
  task_label   = "Product structure",
  n_bins = 20
) 
euclid_init <- make_task_plot(
  csv_file     = "dual-v2/data/mixed_data_separate_init.csv",
  subject_col  = sj_ID,
  progress_col = prog_e_l,
  pleasure_col = pleasure_e,
  x_label      = "Progress in euclidian structure",
  task_label   = "Euclidian structure",
  n_bins = 20
) 

sum_rep <- make_task_plot(
  csv_file     = "dual-v2/data/mixed_data_separate_rep.csv",
  subject_col  = sj_ID,
  progress_col = prog_a_l,
  pleasure_col = pleasure_a,
  x_label      = "Progress in sum structure",
  task_label   = "",
  n_bins = 20
)
product_rep <- make_task_plot(
  csv_file     = "dual-v2/data/mixed_data_separate_rep.csv",
  subject_col  = sj_ID,
  progress_col = prog_p_l,
  pleasure_col = pleasure_p,
  x_label      = "Progress in product structure",
  task_label   = "",
  n_bins = 20
) 
euclid_rep <- make_task_plot(
  csv_file     = "dual-v2/data/mixed_data_separate_rep.csv",
  subject_col  = sj_ID,
  progress_col = prog_e_l,
  pleasure_col = pleasure_e,
  x_label      = "Progress in euclidian structure",
  task_label   = "",
  n_bins = 20
) 

structure_figure <- sum_init + product_init + euclid_init + sum_rep + product_rep + euclid_rep +
  plot_layout(ncol = 3) +
  plot_annotation(tag_levels = "a") &
  theme(
    plot.tag = element_text(face = "bold", size = 9),
    # place tag inside panel, top-left
    plot.tag.position = "topleft",
    plot.tag.just = c(0, 1),  # 0 = left, 1 = top
    plot.title = element_text(hjust = 0.5), 
    plot.title.position = "plot"
  )

structure_figure




