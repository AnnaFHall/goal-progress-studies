%% Main analysis
init_data=readtable('maze_init.csv');

mazeProgressA_z = fitlme(init_data,'z_pleasure~progress_a+(progress_a|sjId)','FitMethod','REML');
mazeProgressN_z = fitlme(init_data,'z_pleasure~progress_n+(progress_n|sjId)','FitMethod','REML');
mazeProgressL_z = fitlme(init_data,'z_pleasure~progress_l+(progress_l|sjId)','FitMethod','REML');
mazedProgressA_z = fitlme(init_data,'z_pleasure~dprogress_a+(dprogress_a|sjId)','FitMethod','REML');
mazedProgressN_z = fitlme(init_data,'z_pleasure~dprogress_n+(dprogress_n|sjId)','FitMethod','REML');
mazedProgressL_z = fitlme(init_data,'z_pleasure~dprogress_l+(dprogress_l|sjId)','FitMethod','REML');

%% Assumption checks

plotResiduals(mazeProgressL_z)
plotResiduals(mazeProgressL_z,'fitted')
plotResiduals(mazeProgressL_z, 'probability')

%% Robustness check - bootstrapping

init_data.sjId = categorical(init_data.sjId);
% Original model
lme0 = fitlme(init_data, ...
    'z_pleasure ~ progress_l + (progress_l|sjId)', ...
    'FitMethod', 'REML');

% Extract fixed effects once to get number of coefficients and names
[beta0, betaNames] = fixedEffects(lme0);

nBoot = 1000;
subjects = unique(init_data.sjId);
nSubj = numel(subjects);
nFE = numel(beta0);

bootFE = NaN(nBoot, nFE);
converged = false(nBoot,1);

for b = 1:nBoot
    % Resample subjects with replacement
    drawIdx = randi(nSubj, nSubj, 1);
    sampledSubjects = subjects(drawIdx);

    % Build bootstrap dataset
    bootData = init_data([],:);   % empty table with same variables

    for j = 1:nSubj
        thisSubj = sampledSubjects(j);
        tmp = init_data(init_data.sjId == thisSubj, :);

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

mazeProgressL_z_cImp = fitlme(init_data,'z_pleasure~progress_l+charity_imp+(progress_l+charity_imp|sjId)','FitMethod','REML');
mazeProgressL_z_cImp_int = fitlme(init_data,'z_pleasure~progress_l*charity_imp+(progress_l+charity_imp|sjId)','FitMethod','REML');

mazeProgressL_cRate = fitlme(init_data,'pleasure~progress_l+charity_rate+(progress_l+charity_rate|sjId)','FitMethod','REML');
mazeProgressL_z_cRate = fitlme(init_data,'z_pleasure~progress_l+charity_rate+(progress_l+charity_rate|sjId)','FitMethod','REML');

[mazeProgressL_cImp_B,mazeProgressL_cImp_Bnames] = randomEffects(mazeProgressL_cImp);
[mazeProgressL_z_cImp_B,mazeProgressL_z_cImp_Bnames] = randomEffects(mazeProgressL_z_cImp);
[mazeProgressL_z_cImp_int_B,mazeProgressL_z_cImp_int_Bnames] = randomEffects(mazeProgressL_z_cImp_int);
%% 
low_imp_rep = data(data.charity_imp <= mean(data.charity_imp,'omitnan'), :);
high_imp_rep = data(data.charity_imp > mean(data.charity_imp,'omitnan'), :);
mazeProgress_lowImp_rep = fitlme(low_imp_rep,'z_pleasure~progress_l+(progress_l|sjId)','FitMethod','REML');
mazeProgress_highImp_rep = fitlme(high_imp_rep,'z_pleasure~progress_l+(progress_l|sjId)','FitMethod','REML');
%% Exploratory analyses
mazeProgressL_z_tepsA = fitlme(init_data,'z_pleasure~progress_l+tepsA+(progress_l|sjId)','FitMethod','REML');
mazeProgressL_z_tepsC = fitlme(init_data,'z_pleasure~progress_l+tepsC+(progress_l|sjId)','FitMethod','REML');
mazeProgressL_z_phq = fitlme(init_data,'z_pleasure~progress_l+phq+(progress_l|sjId)','FitMethod','REML');
mazeProgressL_z_bhs = fitlme(init_data,'z_pleasure~progress_l+bhs+(progress_l|sjId)','FitMethod','REML');
mazeProgressL_z_aesB = fitlme(init_data,'z_pleasure~progress_l+aesB+(progress_l|sjId)','FitMethod','REML');
mazeProgressL_z_aesC = fitlme(init_data,'z_pleasure~progress_l+aesC+(progress_l|sjId)','FitMethod','REML');
mazeProgressL_z_aesE = fitlme(init_data,'z_pleasure~progress_l+aesE+(progress_l|sjId)','FitMethod','REML');
mazeProgressL_z_aesO = fitlme(init_data,'z_pleasure~progress_l+aesO+(progress_l|sjId)','FitMethod','REML');
%% 
mean(init_data.charity_rate) % 396.8473

low_charity = init_data(init_data.charity_rate <= 396.8473, :); % Subgroup where Var1 <= median
high_charity = init_data(init_data.charity_rate > 396.8473, :);  % Subgroup where Var1 > median

mazeProgressL_z_cImp_low = fitlme(low_charity,'z_pleasure~progress_l+charity_imp+(progress_l+charity_imp|sjId)','FitMethod','REML');
mazeProgressL_z_cImp_high = fitlme(high_charity,'z_pleasure~progress_l+charity_imp+(progress_l+charity_imp|sjId)','FitMethod','REML');





