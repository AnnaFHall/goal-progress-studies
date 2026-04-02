%% Main analysis in combined reward structures

data_combined=readtable('combined_data_rep.csv');

modelA_rep = fitlme(data_combined,'pleasure~progress_a+(progress_a|sj)');
modelL_rep = fitlme(data_combined,'pleasure~progress_l+(progress_l|sj)');

%% Main analysis in separate reward structures

data_separate=readtable('mixed_data_separate_rep.csv');

addA = fitlme(data_separate,'pleasure_a~prog_a_a+(prog_a_a|sj_ID)','FitMethod','REML');
addL = fitlme(data_separate,'pleasure_a~prog_a_l+(prog_a_l|sj_ID)','FitMethod','REML');

prodA = fitlme(data_separate,'pleasure_p~prog_p_a+(prog_p_a|sj_ID)','FitMethod','REML');
prodL = fitlme(data_separate,'pleasure_p~prog_p_l+(prog_p_l|sj_ID)','FitMethod','REML');

eucA = fitlme(data_separate,'pleasure_e~prog_e_a+(prog_e_a|sj_ID)','FitMethod','REML');
eucL = fitlme(data_separate,'pleasure_e~prog_e_l+(prog_e_l|sj_ID)','FitMethod','REML');

%% Assumption checks

plotResiduals(addL)
plotResiduals(addL, 'fitted')
plotResiduals(addL, 'probability')

plotResiduals(prodL)
plotResiduals(prodL, 'fitted')
plotResiduals(prodL, 'probability')

plotResiduals(eucL)
plotResiduals(eucL, 'fitted')
plotResiduals(eucL, 'probability')

%% Joint model to assess sensitivity to reward structure

mixed_data_z=readtable('mixed_data_z_rep.csv');

joint = fitlme(mixed_data_z,'z_pleasure~prog_aa+prog_ap+prog_ae+prog_pa+prog_pp+prog_pe+prog_ea+prog_ep+prog_ee+(prog_aa+prog_ap+prog_ae+prog_pa+prog_pp+prog_pe+prog_ea+prog_ep+prog_ee|sj_ID)','FitMethod','REML');

%[joint_B,joint_Bnames] = randomEffects(REML_joint);

%% Main analysis of single dimension trials

mixed_data_single=readtable('mixed_data_single_rep.csv');

singleA = fitlme(mixed_data_single,'pleasure_s~prog_s_a+(prog_s_a|sj_ID)','FitMethod','REML');
singleL = fitlme(mixed_data_single,'pleasure_s~prog_s_l+(prog_s_l|sj_ID)','FitMethod','REML');

%% One-dimensional trials in two-dimensional reward structures

add_data = readtable("mixed_1dim_add_rep.csv");
prod_data = readtable("mixed_1dim_prod_rep.csv");
euc_data = readtable("mixed_1dim_euc_rep.csv");

x1dim_add = fitlme(add_data,'pleasure~x1dim_prog+(x1dim_prog|sj_ID)','FitMethod','REML');
x1dim_prod = fitlme(prod_data,'pleasure~x1dim_prog+(x1dim_prog|sj_ID)','FitMethod','REML');
x1dim_euc = fitlme(euc_data,'pleasure~x1dim_prog+(x1dim_prog|sj_ID)','FitMethod','REML');
