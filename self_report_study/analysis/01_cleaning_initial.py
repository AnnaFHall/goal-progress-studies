#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Created on Tue May 30 11:20:06 2023

@author: anna
"""

import json
import numpy as np
import pandas 

#open and load data from json data file
f= open('data.json', 'r')
data = json.load(f)

datas = []
sj_ids = []
final_sjId = []

data = data['__collections__']['version_1']

df = pandas.read_csv('demographics_initial.csv') # requires file with participant ID and completion codes

for i in data:
    sj_ids.append(i)

for i in range(len(df)):
    if df['Completion code'][i]=='C1N97WB8': # add completion code here
        final_sjId.append(df['Participant id'][i])
    else:
        continue

for i in sj_ids:
    if data[i]['subjectID_prolific'] in final_sjId:
        if len(data[i])==12:
            datas.append(data[i]['__collections__']['taskdata']['data'])
   

Nsj = len(datas)
n_qus = 3
n_goals = 3

duration = [] 
pre_progress = [] 
motivation = [] 
reward = [] 
pre_distanceObj = [] 
pre_distanceSub = [] 

direction = []
progress = [] 
post_distance = [] 
pleasure = [] 


for sj in datas:
    d = []
    pre_p = []
    m = []
    rew = []
    im = []
    pdo = []
    pds = []
    di = []
    post_p = []
    pd = []
    pl = []
    if 'responses' not in sj:
        duration.append([np.nan,np.nan,np.nan])
        pre_progress.append([np.nan,np.nan,np.nan])
        motivation.append([np.nan,np.nan,np.nan])
        reward.append([np.nan,np.nan,np.nan])
        pre_distanceObj.append([np.nan,np.nan,np.nan])
        pre_distanceSub.append([np.nan,np.nan,np.nan])
        progress.append([np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan])
        post_distance.append([np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan])
        pleasure.append([np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan,np.nan])
        direction.append([np.nan,np.nan,np.nan,np.nan,np.nan,np.nan])
        continue
    else:
        for i in range(len(sj['responses'])):
            if sj['question_type'][i]=='goal_duration':
                d.append(sj['responses'][i])
            elif sj['question_type'][i] == 'goal_progress':
                pre_p.append(sj['responses'][i])
            elif sj['question_type'][i] == 'reward_motivation':
                m.append(sj['responses'][i])
            elif sj['question_type'][i] == 'reward_reward':
                rew.append(sj['responses'][i])
            elif sj['question_type'][i] == 'reward_impact':
                im.append(sj['responses'][i])
            elif sj['question_type'][i] == 'distance_obj':
                pdo.append(sj['responses'][i])
            elif sj['question_type'][i] == 'distance_subj':
                pds.append(sj['responses'][i])
            elif sj['question_type'][i] == 'event_progress':
                post_p.append(sj['responses'][i])
            elif sj['question_type'][i] == 'event_distance':
                pd.append(sj['responses'][i])
            elif sj['question_type'][i] == 'event_pleasure':
                pl.append(sj['responses'][i])
            elif sj['question_type'][i] == 'event_direction':
                di.append(sj['responses'][i])
    duration.append(d)
    pre_progress.append(pre_p)
    motivation.append(m)
    reward.append(rew)
    pre_distanceObj.append(pdo)
    pre_distanceSub.append(pds)
    progress.append(post_p)
    post_distance.append(pd)
    pleasure.append(pl)
    direction.append(di)

duration = np.array(duration)
pre_progress = np.array(pre_progress)
motivation = np.array(motivation)
reward = np.array(reward)
pre_distanceObj = np.array(pre_distanceObj)
pre_distanceSub = np.array(pre_distanceSub)
progress = np.array(progress)
post_distance = np.array(post_distance)
pleasure = np.array(pleasure)
direction = np.array(direction)

#Questionnaires

q1 = []
q2 = []
q3 = []

q_aes = []
q_teps = []
q_sds = []

for sj in datas:
    q1.append(sj['questionnaire'][0])
    q2.append(sj['questionnaire'][1])
    q3.append(sj['questionnaire'][2])

for sj in q1:
    score = []
    for qu in sj:
        score.append(sj[qu])
    q_teps.append(score)

for sj in q2:
    score = []
    for qu in sj:
        score.append(sj[qu])
    q_aes.append(score)

for sj in q3:
    score = []
    for qu in sj:
        score.append(sj[qu])
    q_sds.append(score)

aes_2 = []
for sj in range(Nsj):
    aes2 = []
    for i in range(18):
        if i == 5 or i==9 or i==10:
            aes2.append(q_aes[sj][i]+1)
        else:
            aes2.append(abs(q_aes[sj][i]-4))
    aes_2.append(aes2)

q_aes_score = []
for sj in aes_2:
    q_aes_score.append(sum(sj))

q_aesC_score = []
q_aesB_score = []
q_aesE_score = []
q_aesO_score = []
for sj in range(50):
    aesC= aes_2[sj][0]+aes_2[sj][2]+aes_2[sj][3]+aes_2[sj][4]+aes_2[sj][7]+aes_2[sj][10]+aes_2[sj][12]+aes_2[sj][15]
    aesB= aes_2[sj][1]+aes_2[sj][5]+aes_2[sj][8]+aes_2[sj][9]+aes_2[sj][11]
    aesE= aes_2[sj][6]+aes_2[sj][13]
    aesO= aes_2[sj][14]+aes_2[sj][16]+aes_2[sj][17]
    q_aesC_score.append(aesC)
    q_aesB_score.append(aesB)
    q_aesE_score.append(aesE)
    q_aesO_score.append(aesO)

q_tepsA = []
q_tepsC = []
teps_2 = []

for sj in range(Nsj):
    teps_con = []
    teps_ant = []
    for i in range(18):
        if i == 6:
            teps_ant.append(abs(q_teps[sj][i]-6))
        elif i==1 or i==3 or i==4 or i==5 or i==7 or i==8 or i==9 or i==12:
            teps_con.append(q_teps[sj][i]+1)
        else:
            teps_ant.append(q_teps[sj][i]+1)
    q_tepsA.append(teps_ant)
    q_tepsC.append(teps_con)

q_tepsA_score = []
q_tepsC_score = []
for sj in q_tepsA:
    q_tepsA_score.append(sum(sj))
for sj in q_tepsC:
    q_tepsC_score.append(sum(sj))

q_sds_score = np.zeros(50)
for sj in range(50):
    for q in range(20):
        if q==0 or q==2 or q==3 or q==6 or q==7 or q==8 or q==9 or q==12 or q==14 or q==18:
            q_sds_score[sj]+=q_sds[sj][q]+1
        else:
            q_sds_score[sj]+=abs(q_sds[sj][q]-4)


#Adjustments for positive and negative progress

positive_progress = np.zeros((Nsj,9))
progress_adjusted = np.zeros((Nsj,9))
progress_positive = np.full((Nsj,9),np.nan)

for sj in range(Nsj):
    for i in range(len(progress[sj])):
        if i<3:
            positive_progress[sj,i]=1
            progress_adjusted[sj,i]=progress[sj,i]
            progress_positive[sj,i]=progress[sj,i]
        if i>2:
            if direction[sj,i-3]==1:
                positive_progress[sj,i]=1
                progress_adjusted[sj,i]=progress[sj,i]
                progress_positive[sj,i]=progress[sj,i]
            if direction[sj,i-3]==0:
                progress_adjusted[sj,i]=progress[sj,i]+100

z_pleasure = np.zeros((Nsj,9))
for sj in range(Nsj):
    z_pleasure[sj]=(pleasure[sj]-np.mean(pleasure[sj]))/np.std(pleasure[sj])
    
z_post_distance = np.zeros((Nsj,9))
for sj in range(Nsj):
    z_post_distance[sj]=(post_distance[sj]-np.mean(post_distance[sj]))/np.std(post_distance[sj])


#Process data for analysis

#All 9 observations
X_progress = np.reshape(progress_adjusted,(Nsj*9))
y_pleasure = np.reshape(pleasure,(Nsj*9))

X_progresspos = np.reshape(progress_positive,(Nsj*9))

group_sj = np.zeros(Nsj*9)
for sj in range(Nsj):
    group_sj[sj*9:(sj*9)+9]=sj+1


# initial observations
X_progress_3 = np.reshape(progress_adjusted[:,:3],(Nsj*3))
y_pleasure_3 = np.reshape(pleasure[:,:3],(Nsj*3))
X_progresspos_3 = np.reshape(progress_positive[:,:3],(Nsj*3))

group_sj_3 = np.zeros(Nsj*3)
for sj in range(Nsj):
    group_sj_3[sj*3:(sj*3)+3]=sj+1


#Exploring effects of reward and motivation
X_reward_3 = np.reshape(reward,(Nsj*3))
X_motivation_3 = np.reshape(motivation,(Nsj*3))
X_preObj = np.reshape(pre_distanceObj,(Nsj*3))
X_preSub = np.reshape(pre_distanceSub,(Nsj*3))
X_duration = np.reshape(duration,(Nsj*3))
X_preProg = np.reshape(pre_progress,(Nsj*3))
X_sds = np.full((Nsj*3),np.nan)
X_aes = np.full((Nsj*3),np.nan)
X_aes_dims = np.full((Nsj*3,4),np.nan)
X_teps = np.full((Nsj*3,2),np.nan)
for sj in range(Nsj):
    X_sds[sj*3:(sj*3)+3]=q_sds_score[sj]
    X_aes[sj*3:(sj*3)+3]=q_aes_score[sj]
    X_aes_dims[sj*3:(sj*3)+3,0]=q_aesB_score[sj]
    X_aes_dims[sj*3:(sj*3)+3,1]=q_aesC_score[sj]
    X_aes_dims[sj*3:(sj*3)+3,2]=q_aesE_score[sj]
    X_aes_dims[sj*3:(sj*3)+3,3]=q_aesO_score[sj]
    X_teps[sj*3:(sj*3)+3,0]=q_tepsA_score[sj]
    X_teps[sj*3:(sj*3)+3,1]=q_tepsC_score[sj]


#Write data to csv

data_3initial = np.column_stack((X_progress_3,X_progresspos_3,y_pleasure_3,np.reshape(z_pleasure[:,:3],(Nsj*3)),X_reward_3,X_motivation_3,X_duration,X_preSub,X_preObj,X_preProg,X_aes,X_aes_dims,X_sds,X_teps,group_sj_3))

data_3_init = pandas.DataFrame(data_3initial,columns=['progress','progress_pos','pleasure','z_pleasure','reward','motivation','duration','distanceSub','distanceObj','preProgress','aes','aes_B','aes_C','aes_E','aes_O','sds','teps_A','teps_C','sjId'])
data_3_init.to_csv('data_3_initial.csv')

reward_9 = np.full((Nsj*9),np.nan)
motivation_9 = np.full((Nsj*9),np.nan)
duration_9 = np.full((Nsj*9),np.nan)
preSubj_9 = np.full((Nsj*9),np.nan)
preObj_9 = np.full((Nsj*9),np.nan)
preProg_9 = np.full((Nsj*9),np.nan)
sds_9 = np.full((Nsj*9),np.nan)
aes_9 = np.full((Nsj*9),np.nan)
aes_dims_9 = np.full((Nsj*9,4),np.nan)
teps_9 = np.full((Nsj*9,2),np.nan)


for sj in range(Nsj):
    reward_9[sj*9:(sj*9)+3]=reward[sj,:]
    reward_9[(sj*9)+3:(sj*9)+6]=reward[sj,:]
    reward_9[(sj*9)+6:(sj*9)+9]=reward[sj,:]
    motivation_9[sj*9:(sj*9)+3]=motivation[sj,:]
    motivation_9[(sj*9)+3:(sj*9)+6]=motivation[sj,:]
    motivation_9[(sj*9)+6:(sj*9)+9]=motivation[sj,:]
    duration_9[sj*9:(sj*9)+3]=duration[sj,:]
    duration_9[(sj*9)+3:(sj*9)+6]=duration[sj,:]
    duration_9[(sj*9)+6:(sj*9)+9]=duration[sj,:]
    preSubj_9[sj*9:(sj*9)+3]=pre_distanceSub[sj,:]
    preSubj_9[(sj*9)+3:(sj*9)+6]=pre_distanceSub[sj,:]
    preSubj_9[(sj*9)+6:(sj*9)+9]=pre_distanceSub[sj,:]
    preObj_9[sj*9:(sj*9)+3]=pre_distanceObj[sj,:]
    preObj_9[(sj*9)+3:(sj*9)+6]=pre_distanceObj[sj,:]
    preObj_9[(sj*9)+6:(sj*9)+9]=pre_distanceObj[sj,:]
    preProg_9[sj*9:(sj*9)+3]=pre_progress[sj,:]
    preProg_9[(sj*9)+3:(sj*9)+6]=pre_progress[sj,:]
    preProg_9[(sj*9)+6:(sj*9)+9]=pre_progress[sj,:]
    sds_9[sj*9:(sj*9)+9]=q_sds_score[sj]
    aes_9[sj*9:(sj*9)+9]=q_aes_score[sj]
    aes_dims_9[sj*9:(sj*9)+9,0]=q_aesB_score[sj]
    aes_dims_9[sj*9:(sj*9)+9,1]=q_aesC_score[sj]
    aes_dims_9[sj*9:(sj*9)+9,2]=q_aesE_score[sj]
    aes_dims_9[sj*9:(sj*9)+9,3]=q_aesO_score[sj]
    teps_9[sj*9:(sj*9)+9,0]=q_tepsA_score[sj]
    teps_9[sj*9:(sj*9)+9,1]=q_tepsC_score[sj]

data_9_init = np.column_stack((X_progress,X_progresspos,y_pleasure,np.reshape(z_pleasure,(Nsj*9)),np.reshape(post_distance,(9*Nsj)),np.reshape(z_post_distance,(9*Nsj)),reward_9,motivation_9,duration_9,preSubj_9,preObj_9,preProg_9,aes_9,aes_dims_9,sds_9,teps_9,group_sj))
data_9_init_df = pandas.DataFrame(data_9_init,columns=['progress','progress_pos','pleasure','z_pleasure','post_distance','z_post_distance','reward','motivation','duration','distanceSub','distanceObj','preProgress','aes','aes_B','aes_C','aes_E','aes_O','sds','teps_A','teps_C','sjId'])
data_9_init_df.to_csv('data_9_init.csv')






