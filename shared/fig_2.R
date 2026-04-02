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

plot1 <- make_task_plot(
  csv_file     = "goal-qus/data/data_9_init.csv",
  subject_col  = sjId,
  progress_col = progress,
  pleasure_col = z_pleasure,
  x_label      = "Self-reported progress",
  task_label   = "Self-report",
  n_bins = 20
)
plot2 <- make_task_plot(
  csv_file     = "goal-maze/data/maze_init.csv",
  subject_col  = sjId,
  progress_col = progress_l,
  pleasure_col = z_pleasure,
  x_label      = "Maze progress",
  task_label   = "Maze game",
  n_bins = 20
) +
  coord_cartesian(xlim = c(-3, 1), ylim = c(-3, 2))
plot3 <- make_task_plot(
  csv_file     = "dual-v2/data/combined_data.csv",
  subject_col  = sj,
  progress_col = progress_l,
  pleasure_col = pleasure,
  x_label      = "Service progress",
  task_label   = "Food-service game",
  n_bins = 20
) +
  coord_cartesian(ylim = c(-3, 2))

###################
### Interaction ###
  
library(tidyverse)
library(lme4)

# Load maze data
dat <- read_csv("goal-maze/data/maze_init.csv") %>%
  mutate(
    sjId = factor(sjId)
  )

# -------------------------------------------------
# 1. Fit model with continuous moderator
# -------------------------------------------------

# Optional but recommended: center charity importance
dat <- dat %>%
  mutate(
    charity_imp_c = scale(charity_imp, center = TRUE, scale = FALSE)[,1]
  )

lmm_int <- lmer(
  z_pleasure ~ progress_l * charity_imp_c +
    (progress_l * charity_imp_c| sjId),
  data = dat
)

# -------------------------------------------------
# 2. Create prediction grid for ±1 SD visualization
# -------------------------------------------------

prog_seq <- seq(
  min(dat$progress_l, na.rm = TRUE),
  max(dat$progress_l, na.rm = TRUE),
  length.out = 200
)

char_sd <- sd(dat$charity_imp_c, na.rm = TRUE)

char_low  <- -char_sd
char_high <-  char_sd

pred_grid <- expand.grid(
  progress_l = prog_seq,
  charity_imp_c = c(char_low, char_high)
)

pred_grid$charity_group <- factor(
  ifelse(pred_grid$charity_imp_c == char_low,
         "Low charity importance (-1 SD)",
         "High charity importance (+1 SD)")
)

# -------------------------------------------------
# 3. Get model predictions (fixed effects only)
# -------------------------------------------------

preds <- predict(
  lmm_int,
  newdata = pred_grid,
  re.form = NA,
  se.fit = TRUE
)

pred_df <- pred_grid %>%
  mutate(
    fit   = preds$fit,
    se    = preds$se.fit,
    lower = fit - 1.96 * se,
    upper = fit + 1.96 * se
  )

# -------------------------------------------------
# 4. Create binned subject-level data (visual only)
# -------------------------------------------------

n_bins <- 20

dat_binned <- dat %>%
  mutate(
    progress_bin = ntile(progress_l, n_bins)
  )

# Use original median split ONLY for visualization of raw data
median_charity <- median(dat$charity_imp, na.rm = TRUE)

dat_binned <- dat_binned %>%
  mutate(
    charity_group = ifelse(charity_imp <= median_charity,
                           "Low charity importance (-1 SD)",
                           "High charity importance (+1 SD)"),
    charity_group = factor(charity_group,
                           levels = c("Low charity importance (-1 SD)",
                                      "High charity importance (+1 SD)"))
  )

plot_points <- dat_binned %>%
  group_by(sjId, charity_group, progress_bin) %>%
  summarise(
    mean_pleasure = mean(z_pleasure, na.rm = TRUE),
    mean_progress = mean(progress_l, na.rm = TRUE),
    .groups = "drop"
  )

# -------------------------------------------------
# 5. Plot
# -------------------------------------------------
plot_points <- plot_points %>% filter(!is.na(charity_group))
interaction <- ggplot() +
  
  # CI ribbons (model-based)
  geom_ribbon(
    data = pred_df,
    aes(x = progress_l,
        ymin = lower,
        ymax = upper,
        fill = charity_group),
    alpha = 0.25,
    show.legend = FALSE
  ) +
  
  # Fixed effect lines (model-based)
  geom_line(
    data = pred_df,
    aes(x = progress_l,
        y = fit,
        color = charity_group),
    linewidth = 0.8
  ) +
  
  # Subject-level binned means (raw data)
  geom_point(
    data = plot_points,
    aes(x = mean_progress,
        y = mean_pleasure,
        group = interaction(sjId, charity_group),
        color = charity_group),
    alpha = 0.1,
    size = 0.6,
    show.legend = FALSE
  ) +
  scale_color_manual(values = c(
    "Low charity importance (-1 SD)"  = "#0072B2",
    "High charity importance (+1 SD)" = "#D55E00"
  ),
  labels = c("High importance", "Low importance")) +
  scale_fill_manual(values = c(
    "Low charity importance (-1 SD)"  = "#0072B2",
    "High charity importance (+1 SD)" = "#D55E00"
  ),
  labels = c("High importance", "Low importance")) +

  labs(
    title = "Maze game: Interaction with goal importance",
    x = "Maze progress",
    y = "Momentary task pleasure (z-scored)",
    color = "Charity importance"
  ) +
  theme_classic(base_size = 7)+
  theme(legend.position = c(0.02, 0.98),   # top left inside panel
        legend.justification = c(0, 1),    # anchor legend by top-left corner
        legend.title = element_blank())+
  coord_cartesian(xlim = c(-3, 1), ylim = c(-3, 2))

final_figure <- plot1 + plot2 + plot3 + interaction +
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


