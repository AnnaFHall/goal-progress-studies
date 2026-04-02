%% Main analysis in combined reward structures

data_combined=readtable('combined_data_init.csv');

modelA_rep = fitlme(data_combined,'pleasure~progress_a+(progress_a|sj)');
modelL_rep = fitlme(data_combined,'pleasure~progress_l+(progress_l|sj)');

%% Main analysis in separate reward structures

data_separate=readtable('mixed_data_separate_init.csv');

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

mixed_data_z=readtable('mixed_data_z_init.csv');

joint = fitlme(mixed_data_z,'z_pleasure~prog_aa+prog_ap+prog_ae+prog_pa+prog_pp+prog_pe+prog_ea+prog_ep+prog_ee+(prog_aa+prog_ap+prog_ae+prog_pa+prog_pp+prog_pe+prog_ea+prog_ep+prog_ee|sj_ID)','FitMethod','REML');

%[joint_B,joint_Bnames] = randomEffects(REML_joint);

%% Main analysis of single dimension trials

mixed_data_single=readtable('mixed_data_single_init.csv');

singleA = fitlme(mixed_data_single,'pleasure_s~prog_s_a+(prog_s_a|sj_ID)','FitMethod','REML');
singleL = fitlme(mixed_data_single,'pleasure_s~prog_s_l+(prog_s_l|sj_ID)','FitMethod','REML');

%% One-dimensional trials in two-dimensional reward structures

add_data = readtable("mixed_1dim_add_init.csv");
prod_data = readtable("mixed_1dim_prod_init.csv");
euc_data = readtable("mixed_1dim_euc_init.csv");

x1dim_add = fitlme(add_data,'pleasure~x1dim_prog+(x1dim_prog|sj_ID)','FitMethod','REML');
x1dim_prod = fitlme(prod_data,'pleasure~x1dim_prog+(x1dim_prog|sj_ID)','FitMethod','REML');
x1dim_euc = fitlme(euc_data,'pleasure~x1dim_prog+(x1dim_prog|sj_ID)','FitMethod','REML');

%% 

mixed_data_separate=readtable('mixed_data_separate.csv');

REML_addA = fitlme(mixed_data_separate,'pleasure_a~prog_a_a+(prog_a_a|sj_ID)','FitMethod','REML');
REML_addA_z = fitlme(mixed_data_separate,'pleasure_a~prog_a_za+(prog_a_za|sj_ID)','FitMethod','REML');
REML_addL = fitlme(mixed_data_separate,'pleasure_a~prog_a_l+(prog_a_l|sj_ID)','FitMethod','REML');
REML_addL_z = fitlme(mixed_data_separate,'pleasure_a~prog_a_zl+(prog_a_zl|sj_ID)','FitMethod','REML');

REML_prodA = fitlme(mixed_data_separate,'pleasure_p~prog_p_a+(prog_p_a|sj_ID)','FitMethod','REML');
REML_prodA_z = fitlme(mixed_data_separate,'pleasure_p~prog_p_za+(prog_p_za|sj_ID)','FitMethod','REML');
REML_prodL = fitlme(mixed_data_separate,'pleasure_p~prog_p_l+(prog_p_l|sj_ID)','FitMethod','REML');
REML_prodL_z = fitlme(mixed_data_separate,'pleasure_p~prog_p_zl+(prog_p_zl|sj_ID)','FitMethod','REML');

REML_eucA = fitlme(mixed_data_separate,'pleasure_e~prog_e_a+(prog_e_a|sj_ID)','FitMethod','REML');
REML_eucA_z = fitlme(mixed_data_separate,'pleasure_e~prog_e_za+(prog_e_za|sj_ID)','FitMethod','REML');
REML_eucL = fitlme(mixed_data_separate,'pleasure_e~prog_e_l+(prog_e_l|sj_ID)','FitMethod','REML');
REML_eucL_z = fitlme(mixed_data_separate,'pleasure_e~prog_e_zl+(prog_e_zl|sj_ID)','FitMethod','REML');

%% 
mixed_data=readtable('mixed_data.csv');

REML_joint = fitlme(mixed_data,'pleasure~prog_aa+prog_ap+prog_ae+prog_pa+prog_pp+prog_pe+prog_ea+prog_ep+prog_ee+(prog_aa+prog_ap+prog_ae+prog_pa+prog_pp+prog_pe+prog_ea+prog_ep+prog_ee|sj_ID)','FitMethod','REML')

[REML_joint_B,REML_joint_Bnames] = randomEffects(REML_joint);

%% 
mixed_data_single=readtable('mixed_data_single.csv');

REML_singleA = fitlme(mixed_data_single,'pleasure_s~prog_s_a+(prog_s_a|sj_ID)','FitMethod','REML');
REML_singleA_z = fitlme(mixed_data_single,'pleasure_s~prog_s_za+(prog_s_za|sj_ID)','FitMethod','REML');
REML_singleL = fitlme(mixed_data_single,'pleasure_s~prog_s_l+(prog_s_l|sj_ID)','FitMethod','REML')
REML_singleL_z = fitlme(mixed_data_single,'pleasure_s~prog_s_zl+(prog_s_zl|sj_ID)','FitMethod','REML');
%% 
add_data = readtable("mixed_1dim_add.csv");
prod_data = readtable("mixed_1dim_prod.csv");
euc_data = readtable("mixed_1dim_euc.csv");

REML_1dim_add = fitlme(add_data,'pleasure~x1dim_prog+(x1dim_prog|sj)','FitMethod','REML')
REML_1dim_prod = fitlme(prod_data,'pleasure~x1dim_prog+(x1dim_prog|sj)','FitMethod','REML')
REML_1dim_euc = fitlme(euc_data,'pleasure~x1dim_prog+(x1dim_prog|sj)','FitMethod','REML')

