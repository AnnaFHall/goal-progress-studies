# ============================================================
# Load required packages
# ============================================================
library(lme4)
library(lmerTest)   # gives p-values
library(ggplot2)
library(dplyr)

setwd("~/Documents/PhD/Project1/dual-v2/data/replicate")
# ============================================================
# Read data
# ============================================================
data <- read.csv("mixed_data_z.csv")

# Ensure subject ID is a factor
data$sj_ID <- as.factor(data$sj_ID)

# ============================================================
# Fit linear mixed-effects model
# ============================================================
model_rep <- lmer(
  z_pleasure ~ prog_aa + prog_ap + prog_ae +
    prog_pa + prog_pp + prog_pe +
    prog_ea + prog_ep + prog_ee +
    (prog_aa + prog_ap + prog_ae +
       prog_pa + prog_pp + prog_pe +
       prog_ea + prog_ep + prog_ee | sj_ID),
  data = data
)

summary(model)

# ============================================================
# Model already fitted as: model
# ============================================================

# Extract fixed effects
coefs_df <- as.data.frame(summary(model_rep)$coefficients)
coefs_df$term <- rownames(coefs_df)

# Rename SE column safely
colnames(coefs_df)[colnames(coefs_df) == "Std. Error"] <- "SE"

# Keep only relevant predictors
plot_data <- coefs_df %>%
  filter(term %in% c("prog_pp", "prog_pe", "prog_ee", "prog_ep")) %>%
  select(term, Estimate, SE)

# Create grouping variables
plot_data <- plot_data %>%
  mutate(
    true_structure = ifelse(term %in% c("prog_pp","prog_pe"),
                            "Product", "Euclidian"),
    modelled_as = ifelse(term %in% c("prog_pp","prog_ep"),
                         "Modelled as Product",
                         "Modelled as Euclidian"),
    CI_low  = Estimate - 1.96 * SE,
    CI_high = Estimate + 1.96 * SE
  )

# Set factor order
plot_data$true_structure <- factor(plot_data$true_structure,
                                   levels = c("Product", "Euclidian"))

plot_data$modelled_as <- factor(
  plot_data$modelled_as,
  levels = c("Modelled as Product", "Modelled as Euclidian")
)

# ============================================================
# Subject-level slopes
# ============================================================
ranefs <- ranef(model_rep)$sj_ID
ranefs$sj_ID <- rownames(ranefs)

fixefs <- fixef(model_rep)

subj_slopes <- ranefs %>%
  mutate(
    prog_pp = fixefs["prog_pp"] + prog_pp,
    prog_pe = fixefs["prog_pe"] + prog_pe,
    prog_ep = fixefs["prog_ep"] + prog_ep,
    prog_ee = fixefs["prog_ee"] + prog_ee
  ) %>%
  select(sj_ID, prog_pp, prog_pe, prog_ep, prog_ee)

subj_long <- subj_slopes %>%
  pivot_longer(-sj_ID,
               names_to = "term",
               values_to = "Estimate") %>%
  mutate(
    true_structure = ifelse(term %in% c("prog_pp","prog_pe"),
                            "Product", "Euclidian"),
    modelled_as = ifelse(term %in% c("prog_pp","prog_ep"),
                         "Modelled as Product",
                         "Modelled as Euclidian")
  )

subj_long$true_structure <- factor(subj_long$true_structure,
                                   levels = levels(plot_data$true_structure))

subj_long$modelled_as <- factor(subj_long$modelled_as,
                                levels = levels(plot_data$modelled_as))

# ============================================================
# Nature-style plot
# ============================================================
star_data <- plot_data %>%
  group_by(true_structure) %>%
  summarise(
    y_pos = max(CI_high) + 0.05  
  )

joint <- ggplot(plot_data,
                aes(x = true_structure,
                    y = Estimate,
                    shape = modelled_as)) +
  geom_point(
    data = subj_long,
    aes(x = true_structure,
        y = Estimate,
        shape = modelled_as),
    position = position_jitterdodge(
      jitter.width = 0.05,
      dodge.width = 0.32
    ),
    size = 0.6,
    alpha = 0.4,
    colour = "grey50"
  ) +
  geom_hline(
    yintercept = 0,
    linetype = "dashed",
    linewidth = 0.4,
    colour = "grey50"
  ) +
  geom_point(position = position_dodge(width = 0.3),
             size = 3.2,
             colour = "black") +
  
  geom_errorbar(aes(ymin = CI_low,
                    ymax = CI_high),
                width = 0.08,
                linewidth = 0.6,
                position = position_dodge(width = 0.3),
                colour = "black") +
  
  geom_text(
    data = star_data,
    aes(x = true_structure, y = y_pos),
    label = "***",
    size = 4,
    inherit.aes = FALSE
  ) +
  
  scale_shape_manual(
    values = c("Modelled as Product"   = 16,
               "Modelled as Euclidian" = 17),
    labels = c("Product", "Euclidian")
  ) +
  
  labs(x = "True structure",
       y = "Standardised beta estimate",
       shape = "Modelled as:") +
  
  theme_classic(base_size = 7) +
  theme(
    axis.title = element_text(size = 7),
    axis.text  = element_text(size = 6),
    legend.position = "top",
    legend.text = element_text(size = 6),
    legend.title = element_text(size = 6),
    legend.key.size = unit(0.3, "cm"),
    legend.direction = "horizontal",    # items on a single line
    legend.box = "vertical",            # title above items
    legend.margin = margin(t = 0, b = 0),      # fine-tune vertical spacing
    legend.spacing.y = unit(0.1, "cm"),        # small gap between title and items
    legend.spacing.x = unit(0.1, "cm"),        # spacing between items
    axis.line = element_line(linewidth = 0.6),
    axis.ticks = element_line(linewidth = 0.6)
  )

joint

joint_rep <- ggplot() +
  
  # SUBJECT-LEVEL EFFECTS (background layer)
  geom_point(
    data = subj_long,
    aes(x = true_structure,
        y = Estimate,
        shape = modelled_as),
    position = position_jitterdodge(
      jitter.width = 0.05,
      dodge.width = 0.32
    ),
    size = 1.2,
    alpha = 0.28,
    colour = "grey40",
    stroke = 0.2
  ) +
  
  # FIXED EFFECT POINTS
  geom_point(
    data = plot_data,
    aes(x = true_structure,
        y = Estimate,
        shape = modelled_as),
    position = position_dodge(width = 0.32),
    size = 3.2,
    colour = "black",
    stroke = 0.4
  ) +
  
  # CONFIDENCE INTERVALS
  geom_errorbar(
    data = plot_data,
    aes(x = true_structure,
        ymin = CI_low,
        ymax = CI_high,
        group = modelled_as),
    width = 0.07,
    linewidth = 0.55,
    position = position_dodge(width = 0.32),
    colour = "black"
  ) +
  
  # SIGNIFICANCE STARS
  geom_text(
    data = star_data,
    aes(x = true_structure, y = y_pos),
    label = "***",
    size = 3.8
  ) +
  
  scale_shape_manual(
    values = c(
      "Modelled as Product" = 16,
      "Modelled as Euclidian" = 17
    ),
    labels = c("Product", "Euclidian")
  ) +
  
  labs(
    x = "True structure",
    y = "Standardised beta estimate",
    shape = "Modelled as:"
  ) +
  
  theme_classic(base_size = 7) +
  theme(
    axis.title = element_text(size = 7),
    axis.text = element_text(size = 6),
    legend.position = "top",
    legend.direction = "horizontal",
    legend.box = "vertical",
    legend.text = element_text(size = 6),
    legend.title = element_text(size = 6),
    legend.key.size = unit(0.32, "cm"),
    axis.line = element_line(linewidth = 0.6),
    axis.ticks = element_line(linewidth = 0.6)
  )

# ============================================================
# 1. Extract subject-level slopes
# ============================================================

ranef_df <- ranef(model_init)$sj_ID
ranef_df$sj_ID <- rownames(ranef_df)

# Convert to dataframe
ranef_df <- as.data.frame(ranef_df)

# Add fixed effects to get full subject-specific slopes
fixef_vals <- fixef(model_init)

ranef_df <- ranef_df %>%
  mutate(
    beta_pp = fixef_vals["prog_pp"] + prog_pp,
    beta_pe = fixef_vals["prog_pe"] + prog_pe,
    beta_ep = fixef_vals["prog_ep"] + prog_ep,
    beta_ee = fixef_vals["prog_ee"] + prog_ee
  )

# ============================================================
# 2. Determine which model wins per subject
# ============================================================

subject_classification <- ranef_df %>%
  mutate(
    product_choice = ifelse(beta_pp > beta_pe,
                            "Modelled as Product",
                            "Modelled as Euclidian"),
    euclidian_choice = ifelse(beta_ep > beta_ee,
                              "Modelled as Product",
                              "Modelled as Euclidian")
  ) %>%
  select(sj_ID, product_choice, euclidian_choice)

# ============================================================
# 3. Create complete confusion matrix
# ============================================================

confusion_data <- bind_rows(
  
  subject_classification %>%
    count(product_choice) %>%
    mutate(True_structure = "Product",
           Modelled_as = product_choice) %>%
    select(True_structure, Modelled_as, n),
  
  subject_classification %>%
    count(euclidian_choice) %>%
    mutate(True_structure = "Euclidian",
           Modelled_as = euclidian_choice) %>%
    select(True_structure, Modelled_as, n)
  
)

# Force full 2x2 structure and fill missing with 0
confusion_data <- confusion_data %>%
  complete(
    True_structure = c("Product", "Euclidian"),
    Modelled_as = c("Modelled as Product",
                    "Modelled as Euclidian"),
    fill = list(n = 0)
  )

# Set factor order
confusion_data$True_structure <- factor(confusion_data$True_structure,
                                        levels = c("Product", "Euclidian"))

confusion_data$Modelled_as <- factor(confusion_data$Modelled_as,
                                     levels = c("Modelled as Product",
                                                "Modelled as Euclidian"))


# Clean labels
confusion_data <- confusion_data %>%
  mutate(
    Modelled_structure = ifelse(Modelled_as == "Modelled as Product",
                                "Product", "Euclidian")
  )

confusion_data$Modelled_structure <- factor(confusion_data$Modelled_structure,
                                            levels = c("Product", "Euclidian"))

# ============================================================
# Plot
# ============================================================

confusion_init <- ggplot(confusion_data,
                    aes(x = True_structure,
                        y = Modelled_structure)) +
  
  geom_tile(aes(fill = True_structure == Modelled_structure),
            colour = "black",
            linewidth = 0.6) +
  
  geom_text(aes(label = n),
            size = 2.5) +
  
  scale_fill_manual(values = c("TRUE" = "#7AAE7F",
                               "FALSE" = "white")) +
  
  labs(x = "True structure",
       y = "Modelled structure") +
  
  theme_classic(base_size = 7) +
  
  theme(
    axis.line  = element_blank(),
    axis.ticks = element_blank(),
    panel.grid = element_blank(),
    legend.position = "none",
    axis.title = element_text(size = 7),
    axis.text  = element_text(size = 6)
  )

# ============================================================
# Single dimension
# ============================================================
library(purrr)

# ============================================================
# 1. Read data
# ============================================================
datasets <- list(
  Additive = read.csv("mixed_1dim_add_init.csv"),
  Product  = read.csv("mixed_1dim_prod_init.csv"),
  Euclidian= read.csv("mixed_1dim_euc_init.csv"),
  Single   = read.csv("mixed_data_single_init.csv")
)

# Ensure IDs are factors
datasets <- datasets %>%
  imap(~ {
    df <- .x
    id_col <- grep("sj|sj_ID", names(df), value = TRUE)[1]
    df[[id_col]] <- as.factor(df[[id_col]])
    df
  })

# ============================================================
# 2. Define formulas for each dataset
# ============================================================
formulas_init <- list(
  Additive = as.formula("pleasure ~ X1dim_prog + (X1dim_prog | sj_ID)"),
  Product  = as.formula("pleasure ~ X1dim_prog + (X1dim_prog | sj_ID)"),
  Euclidian= as.formula("pleasure ~ X1dim_prog + (X1dim_prog | sj_ID)"),
  Single   = as.formula("pleasure_s ~ prog_s_l + (prog_s_l | sj_ID)")
)

# ============================================================
# 3. Fit models dynamically
# ============================================================
models_init <- imap(datasets, ~ lmer(formulas_init[[.y]], data = .x))

# ============================================================
# 4. Extract fixed effect coefficients dynamically
# ============================================================
extract_coef <- function(mod, structure_name) {
  coefs <- summary(mod)$coefficients
  # pick first non-intercept fixed effect as the predictor
  predictor <- setdiff(rownames(coefs), "(Intercept)")[1]
  
  data.frame(
    structure = structure_name,
    predictor = predictor,
    beta      = coefs[predictor, "Estimate"],
    SE        = coefs[predictor, "Std. Error"]
  )
}

betas <- imap_dfr(models_init, extract_coef)

# Compute 95% confidence intervals
betas <- betas %>%
  mutate(
    CI_low  = beta - 1.96 * SE,
    CI_high = beta + 1.96 * SE
  )

#######################
#Significance brackets#
#######################

y_max <- max(betas$CI_high)

bracket_data <- data.frame(
  x_start = c(1, 2, 3),  # Additive, Product, Euclidian
  x_end   = c(4, 4, 4),  # Single
  y       = y_max + c(0.15, 0.35, 0.55)  # stagger vertically
)


# ============================================================
# 5. Plot (NHB-ready)
# ============================================================
# ggplot(betas, aes(x = structure, y = beta)) +
#   geom_point(size = 3, colour = "#1B4F72") +
#   geom_errorbar(aes(ymin = CI_low, ymax = CI_high),
#                 width = 0.15,
#                 linewidth = 0.6,
#                 colour = "#1B4F72") +
#   labs(x = "Structure",
#        y = "Beta estimate") +
#   theme_classic(base_size = 7) +
#   theme(
#     axis.title  = element_text(size = 7),
#     axis.text   = element_text(size = 6),
#     axis.line   = element_line(linewidth = 0.6),
#     axis.ticks  = element_line(linewidth = 0.6)
#   )

# ============================================================
# 5. Plot with SE as error bars
# ============================================================
singles_init <- ggplot(betas, aes(x = structure, y = beta)) +
  geom_point(size = 3, colour = "black") +
  geom_errorbar(aes(ymin = CI_low,
                    ymax = CI_high),
                width = 0.15,
                linewidth = 0.6,
                colour = "black") +
  
  # horizontal bracket lines
  geom_segment(data = bracket_data,
               aes(x = x_start, xend = x_end,
                   y = y, yend = y),
               inherit.aes = FALSE,
               linewidth = 0.6) +
  
  # asterisks
  geom_text(data = bracket_data,
            aes(x = (x_start + x_end)/2,
                y = y + 0.03),
            label = "***",
            size = 4,
            inherit.aes = FALSE) +
  
  labs(x = "Structure underlying one-dimensional progress",
       y = "Standardised beta estimate") +
  theme_classic(base_size = 7) +
  theme(
    axis.title  = element_text(size = 7),
    axis.text   = element_text(size = 6),
    axis.line   = element_line(linewidth = 0.6),
    axis.ticks  = element_line(linewidth = 0.6)
  )


figure_3_init <- 
  ((joint_init / confusion_init + 
     plot_layout(heights = c(1.3, 1))) | 
  singles_init) +
  plot_layout(widths = c(1,1.2))

figure_3_init +
  plot_annotation(tag_levels = "a") &
  theme(
    plot.tag = element_text(face = "bold", size = 9),
    plot.tag.position = c(0, 1),
    plot.title = element_text(hjust = 0.5), 
    plot.title.position = "plot"
  )


