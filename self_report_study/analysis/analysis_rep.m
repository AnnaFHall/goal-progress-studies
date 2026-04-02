%% Main analyses

repdata_3=readtable('data_3_rep.csv');
repdata_9=readtable('data_9_rep.csv');

REML_progress_3 = fitlme(repdata_3,'z_pleasure~progress+(progress|sjId)','FitMethod','REML');
REML_progress_9 = fitlme(repdata_9,'z_pleasure~progress+(progress|sjId)','FitMethod','REML');

%% Assumption checks

plotResiduals(REML_progress_9)
plotResiduals(REML_progress_9,'fitted')
plotResiduals(REML_progress_9,'probability')

%% 

REML_distanceSub_pvss5 = fitlme(zdata3,'distanceSub~pvss5+(1|sjId)','FitMethod','REML');
REML_distanceSub_pvss = fitlme(zdata3,'distanceSub~pvss+(1|sjId)','FitMethod','REML');
REML_distanceSub_bhs = fitlme(zdata3,'distanceSub~bhs+(1|sjId)','FitMethod','REML');
REML_distanceSub_phq = fitlme(zdata3,'distanceSub~phq+(1|sjId)','FitMethod','REML');
REML_distanceSub_all = fitlme(zdata3,'distanceSub~pvss+bhs+phq+(1|sjId)','FitMethod','REML');
