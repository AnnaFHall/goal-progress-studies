%% 
data=readtable('maze_rep.csv');

REML_mazeProgressA_z = fitlme(data,'z_pleasure~dprogress_a+(dprogress_a|sjId)','FitMethod','REML');
REML_mazeProgressL_z = fitlme(data,'z_pleasure~dprogress_l+(dprogress_l|sjId)','FitMethod','REML');
REML_mazedProgressA_z = fitlme(data,'z_pleasure~dprogress_a+(dprogress_a|sjId)','FitMethod','REML');
REML_mazedProgressL_z = fitlme(data,'z_pleasure~dprogress_l+(dprogress_l|sjId)','FitMethod','REML');

%% Assumption checks

plotResiduals(REML_mazeProgressL_z)
plotResiduals(REML_mazeProgressL_z,'fitted')
plotResiduals(REML_mazeProgressL_z, 'probability')

%% Robustness check - bootstrapping

data.sjId = categorical(data.sjId);
% Original model
lme0 = fitlme(data, ...
    'z_pleasure ~ progress_l + (progress_l|sjId)', ...
    'FitMethod', 'REML');

% Extract fixed effects once to get number of coefficients and names
[beta0, betaNames] = fixedEffects(lme0);

nBoot = 1000;
subjects = unique(data.sjId);
nSubj = numel(subjects);
nFE = numel(beta0);

bootFE = NaN(nBoot, nFE);
converged = false(nBoot,1);

for b = 1:nBoot
    % Resample subjects with replacement
    drawIdx = randi(nSubj, nSubj, 1);
    sampledSubjects = subjects(drawIdx);

    % Build bootstrap dataset
    bootData = data([],:);   % empty table with same variables

    for j = 1:nSubj
        thisSubj = sampledSubjects(j);
        tmp = data(data.sjId == thisSubj, :);

        % Give this resampled cluster a NEW ID so duplicate draws
        % are treated as separate bootstrap subjects
        tmp.sjId = repmat(categorical(string("boot_" + j)), height(tmp), 1);

        bootData = [bootData; tmp];
    end

    % Refit model; skip failed fits
    try
        mdl = fitlme(bootData, ...
            'z_pleasure ~ progress_l + (progress_l|sjId)', ...
            'FitMethod', 'REML');

        bootFE(b,:) = fixedEffects(mdl)';
        converged(b) = true;

    catch
        % leave row as NaN
    end
end

% Keep successful fits only
bootFE = bootFE(converged,:);

% Bootstrap summaries
bootSE = std(bootFE, 0, 1);
bootCI = prctile(bootFE, [2.5 97.5], 1);
bootMean = mean(bootFE, 1);

% Show results
resultsTable = table( ...
    betaNames, ...
    beta0, ...
    bootMean', ...
    bootSE', ...
    bootCI(1,:)', ...
    bootCI(2,:)', ...
    'VariableNames', {'Term','OrigBeta','BootMean','BootSE','CI2_5','CI97_5'});

disp(resultsTable)

%% Goal importance interactions

REML_mazeProgressL_cImp = fitlme(data,'z_pleasure~progress_l+charity_imp+(progress_l+charity_imp|sjId)','FitMethod','REML');
REML_mazeProgressL_cImp_int = fitlme(data,'z_pleasure~progress_l*charity_imp+(progress_l+charity_imp|sjId)','FitMethod','REML');

REML_mazeProgressL_cRate = fitlme(data,'z_pleasure~progress_l+charity_rate+(progress_l+charity_rate|sjId)','FitMethod','REML');

[REML_mazeProgressL_cImp_B,REML_mazeProgressL_cImp_Bnames] = randomEffects(REML_mazeProgressL_cImp);
[REML_mazeProgressL_cImp_int_B,REML_mazeProgressL_cImp_int_Bnames] = randomEffects(REML_mazeProgressL_cImp_int);
%% Exploratory analyses

REML_mazeProgressL_z_pvss = fitlme(data,'z_pleasure~progress_l+pvss+(progress_l|sjId)','FitMethod','REML');
REML_mazeProgressL_z_phq = fitlme(data,'z_pleasure~progress_l+phq+(progress_l|sjId)','FitMethod','REML');
REML_mazeProgressL_z_bhs = fitlme(data,'z_pleasure~progress_l+bhs+(progress_l|sjId)','FitMethod','REML');
