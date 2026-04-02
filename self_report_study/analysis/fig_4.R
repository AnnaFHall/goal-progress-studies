library(tidyverse)
library(lme4)
library(patchwork)

setwd("~/Documents/PhD/Project1")

make_qu_distance_plot <- function(csv_file, subject_col, qu_col, x_label, task_label=NULL, transform_qu=NULL) {
  # -----------------------------
  # Read and prep data
  # -----------------------------
  dat <- readr::read_csv(csv_file) %>%
    transmute(
      subject = factor({{ subject_col }}),
      qu = {{ qu_col }},
      distanceSub = distanceSub
    )
  # -----------------------------
  # Transform qu if needed
  # -----------------------------
  if (!is.null(transform_qu)) {
    dat <- dat %>%
      mutate(qu = transform_qu(qu))
  }
  # -----------------------------
  # Fit LME (trial-level data)
  # -----------------------------
  lmm <- lmer(distanceSub ~ qu + (1 | subject), data = dat)
  
  # -----------------------------
  # Aggregate per subject for plotting
  # -----------------------------
  plot_points <- dat %>%
    group_by(subject, qu) %>%
    summarise(mean_distance = mean(distanceSub, na.rm = TRUE), .groups = "drop")
  
  # -----------------------------
  # Fixed-effect predictions + CI (limited to data range)
  # -----------------------------
  # Determine plotting range strictly from the trial-level data after transformation
  qu_min <- min(dat$qu, na.rm = TRUE)
  qu_max <- max(dat$qu, na.rm = TRUE)
  
  # Generate prediction grid only inside the observed range
  pred_grid <- tibble(qu = seq(qu_min, qu_max, length.out = 200))
  
  # Predict
  preds <- predict(lmm, newdata = pred_grid, re.form = NA, se.fit = TRUE)
  
  pred_df <- pred_grid %>%
    mutate(
      fit = preds$fit,
      se = preds$se.fit,
      lower = fit - 1.96 * se,
      upper = fit + 1.96 * se
    )
  
  # Clip predictions to the min/max of plot_points to ensure line/ribbon does not exceed points
  pred_df <- pred_df %>%
    filter(qu >= min(plot_points$qu) & qu <= max(plot_points$qu))
  
  # -----------------------------
  # Plot
  # -----------------------------
  ggplot() +
    geom_ribbon(data = pred_df, aes(x = qu, ymin = lower, ymax = upper), alpha = 0.25, fill = "black") +
    geom_line(data = pred_df, aes(x = qu, y = fit), linewidth = 0.8, color = "black") +
    geom_point(data = plot_points, aes(x = qu, y = mean_distance), alpha = 0.2, size = 0.6) +
    labs(title = task_label, x = x_label, y = "Subjective goal distance") +
    theme_classic(base_size = 7)
}

# -----------------------------
# 
# -----------------------------
csv_file <- "goal-qus/data/data_9_init.csv"  # replace with your CSV path

# PVSS transformed to 1 - qu
p_aes <- make_qu_distance_plot(csv_file, sjId, aes, "AES score") 
p_sds  <- make_qu_distance_plot(csv_file, sjId, sds, "SDS score")
p_tepsC  <- make_qu_distance_plot(csv_file, sjId, teps_C, "TEPS_C score")
p_tepsA  <- make_qu_distance_plot(csv_file, sjId, teps_A, "TEPS_A score")

# Combine plots vertically
combined_figure <- p_aes + p_sds + p_tepsC + p_tepsA +
  plot_layout(ncol = 3, widths = c(1,1,1), heights = c(2,2,2)) +
  plot_annotation(tag_levels = "a") &
  theme(
    plot.tag = element_text(face = "bold", size = 9),
    plot.tag.position = c(0, 1),
    plot.title = element_text(hjust = 0.5), 
    plot.title.position = "plot"
  )

combined_figure
