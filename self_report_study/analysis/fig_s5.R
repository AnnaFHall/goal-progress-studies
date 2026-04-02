library(tidyverse)
library(reshape2)

setwd("")

# Read data
qus_rep <- readr::read_csv("z_data_9.csv")

# Select variables
qus <- qus_rep %>%
  select(pvss, phq, bhs)

# -----------------------------
# Correlation matrix
# -----------------------------

# Select variables
qus <- qus_rep[, c("pvss", "phq", "bhs")]

# Correlation matrix
cor_matrix <- cor(qus, use = "complete.obs", method = "spearman")

cor_matrix

cor_long <- melt(cor_matrix)

cor_long$Var1 <- factor(cor_long$Var1, levels = rownames(cor_matrix))
cor_long$Var2 <- factor(cor_long$Var2, levels = colnames(cor_matrix))

# Keep lower triangle + diagonal
cor_half <- subset(cor_long,
                   as.numeric(Var1) >= as.numeric(Var2))

ggplot(cor_half, aes(Var2, Var1, fill = value)) +
  geom_tile(color = "white") +
  geom_text(aes(label = sprintf("%.2f", value)), size = 4,color = "white") +
  scale_fill_gradient2(
    low = "black",
    mid = "white",
    high = "black",
    midpoint = 0,
    limits = c(-1, 1),
    guide = "none"
  ) +
  coord_fixed() +
  theme_minimal(base_size = 12) +
  theme(
    axis.title = element_blank(),
    panel.grid = element_blank(),
    axis.text.x = element_text(angle = 45, hjust = 1)
  ) + scale_x_discrete(labels = c("pvss" = "PVSS",
                                  "phq" = "PHQ",
                                  "bhs" = "BHS")) +
  scale_y_discrete(labels = c("pvss" = "PVSS",
                              "phq" = "PHQ",
                              "bhs" = "BHS"))