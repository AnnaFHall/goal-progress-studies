%% Main analyses
initdata_3=readtable('data_3_init.csv');
initdata_9=readtable("data_9_init.csv");

REML_progress_3 = fitlme(initdata_3,'z_pleasure~progress+(progress|sjId)','FitMethod','REML');
REML_progress_9 = fitlme(initdata_9,'z_pleasure~progress+(progress|sjId)','FitMethod','REML');
REML_progress_pos_z = fitlme(initdata_9,'z_pleasure~progress_pos+(progress_pos|sjId)','FitMethod','REML');
%% Assumption checks

plotResiduals(REML_progress_9)
plotResiduals(REML_progress_9,'fitted')
plotResiduals(REML_progress_9,'probability')

%% Clinical associations

REML_distanceSub_sds = fitlme(initdata_3,'distanceSub~sds+(1|sjId)','FitMethod','REML');
REML_distanceSub_tepsA = fitlme(initdata_3,'distanceSub~teps_A+(1|sjId)','FitMethod','REML');
REML_distanceSub_tepsC = fitlme(initdata_3,'distanceSub~teps_C+(1|sjId)','FitMethod','REML');
REML_distanceSub_aes = fitlme(initdata_3,'distanceSub~aes+(1|sjId)','FitMethod','REML');
REML_distanceSub_aesC = fitlme(initdata_3,'distanceSub~aes_C+(1|sjId)','FitMethod','REML');
REML_distanceSub_aesO = fitlme(initdata_3,'distanceSub~aes_O+(1|sjId)','FitMethod','REML');





