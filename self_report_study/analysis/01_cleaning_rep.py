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
f= open('data_replicate.json', 'r')
data = json.load(f)

datas = []
sj_ids = []
final_sjId = []

data = data['__collections__']['version_2']

df = pandas.read_csv('demographics_replicate.csv') # requires file with participant ID and completion codes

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
raw_phq=np.zeros((Nsj,9))
raw_pvss=np.zeros((Nsj,21))
raw_bhs=np.zeros((Nsj,20))

for sj in range(Nsj):
    if 'responses' not in datas[sj]:
        continue
    else:
        for i,j in enumerate(datas[sj]['responses'][0]):
            raw_phq[sj,i]=datas[sj]['responses'][0][j]
        for k,m in enumerate(datas[sj]['responses'][1]):
            raw_pvss[sj,k]=datas[sj]['responses'][1][m]+1
        for x,y in enumerate(datas[sj]['responses'][2]):
            raw_bhs[sj,x]=datas[sj]['responses'][2][y]
        
phq_score = np.sum(raw_phq,axis=1)
phq_score_final=np.delete(phq_score,(57,42,5))

pvss_score = np.zeros((Nsj,6))
pvss_domains = ['reward_valuation','reward_expectancy','effort_valuation','reward_anticipation','initial_responsiveness','reward_satiation']

for sj in range(Nsj):
    pvss_score[sj,0]=raw_pvss[sj,3]+raw_pvss[sj,11]+raw_pvss[sj,13]
    pvss_score[sj,1]=raw_pvss[sj,6]+raw_pvss[sj,8]+raw_pvss[sj,12]+raw_pvss[sj,18]
    pvss_score[sj,2]=raw_pvss[sj,1]+raw_pvss[sj,14]+raw_pvss[sj,19]+raw_pvss[sj,20]
    pvss_score[sj,3]=raw_pvss[sj,7]+raw_pvss[sj,10]+raw_pvss[sj,15]
    pvss_score[sj,4]=raw_pvss[sj,0]+raw_pvss[sj,2]+raw_pvss[sj,5]+raw_pvss[sj,16]
    pvss_score[sj,5]=raw_pvss[sj,4]+raw_pvss[sj,9]+raw_pvss[sj,17]

pvss_total = np.sum(pvss_score,axis=1)

pvss_score_final = np.delete(pvss_score,(57,42,5),axis=0)
pvss_total_final = np.delete(pvss_total,(57,42,5)) 


bhs_score=np.zeros((Nsj,20))

for sj in range(Nsj):
    if 'responses' not in datas[sj].keys():
        continue
    else:
        for q in range(20):
            if q==0 or q==2 or q==4 or q==5 or q==7 or q==9 or q==12 or q==14 or q==18:
                bhs_score[sj,q]=(raw_bhs[sj,q])
            else:
                bhs_score[sj,q]=(-raw_bhs[sj,q])+1
                
bhs_total=np.sum(bhs_score,axis=1)


#Adjustments for positive and negative progress

positive_progress = np.zeros((Nsj,9))
positive_pleasure = np.zeros((Nsj,9))

for sj in range(Nsj):
    for i in range(len(progress[sj])):
        if progress[sj,i]>=0:
            positive_progress[sj,i]=1
        if pleasure[sj,i]>=0:
            positive_pleasure[sj,i]=1
          
z_pleasure = np.zeros((Nsj,9))
for sj in range(Nsj):
    z_pleasure[sj]=(pleasure[sj]-np.mean(pleasure[sj]))/np.std(pleasure[sj])
    
z_post_distance = np.zeros((Nsj,9))
for sj in range(Nsj):
    z_post_distance[sj]=(post_distance[sj]-np.mean(post_distance[sj]))/np.std(post_distance[sj])


#Process data for analysis

#All 9 observations
X_progress = np.reshape(progress,(Nsj*9))
y_pleasure = np.reshape(pleasure,(Nsj*9))

X_progresspos = np.reshape(positive_progress,(Nsj*9))

group_sj = np.zeros(Nsj*9)
for sj in range(Nsj):
    group_sj[sj*9:(sj*9)+9]=sj+1


# initial observations
X_progress_3 = np.reshape(progress[:,:3],(Nsj*3))
y_pleasure_3 = np.reshape(pleasure[:,:3],(Nsj*3))
X_progresspos_3 = np.reshape(positive_progress[:,:3],(Nsj*3))

group_sj_3 = np.zeros(Nsj*3)
for sj in range(Nsj):
    group_sj_3[sj*3:(sj*3)+3]=sj+1

X_reward_3 = np.reshape(reward,(Nsj*3))
X_motivation_3 = np.reshape(motivation,(Nsj*3))
X_preObj = np.reshape(pre_distanceObj,(Nsj*3))
X_preSub = np.reshape(pre_distanceSub,(Nsj*3))
X_duration = np.reshape(duration,(Nsj*3))
X_preProg = np.reshape(pre_progress,(Nsj*3))
X_pvss = np.full((Nsj*3),np.nan)
X_pvss_dims = np.full((Nsj*3,6),np.nan)
X_pvss_4 = np.full((Nsj*3),np.nan)
X_phq = np.full((Nsj*3),np.nan)
X_bhs = np.full((Nsj*3),np.nan)
for sj in range(Nsj):
    X_pvss[sj*3:(sj*3)+3]=pvss_total[sj]
    X_pvss_4[sj*3:(sj*3)+3]=pvss_score[sj,4]
    X_phq[sj*3:(sj*3)+3]=phq_score[sj]
    X_bhs[sj*3:(sj*3)+3]=bhs_total[sj]
for sj in range(Nsj):
    for i in range(6):
        X_pvss_dims[sj*3:(sj*3)+3,i]=pvss_score[sj,i]



#Write data to csv

zdata_3 = np.column_stack((X_progress_3,y_pleasure_3,np.reshape(z_pleasure[:,:3],(Nsj*3)),X_reward_3,X_motivation_3,X_duration,X_preSub,X_preObj,X_preProg,X_pvss_dims,X_pvss,X_bhs,X_phq,group_sj_3))

zdata_3_df = pandas.DataFrame(zdata_3,columns=['progress','pleasure','z_pleasure','reward','motivation','duration','distanceSub','distanceObj','preProgress','pvss1','pvss2','pvss3','pvss4','pvss5','pvss6','pvss','bhs','phq','sjId'])
zdata_3_df.to_csv('data_3_rep.csv')

reward_9 = np.full((Nsj*9),np.nan)
motivation_9 = np.full((Nsj*9),np.nan)
duration_9 = np.full((Nsj*9),np.nan)
preSubj_9 = np.full((Nsj*9),np.nan)
preObj_9 = np.full((Nsj*9),np.nan)
preProg_9 = np.full((Nsj*9),np.nan)
pvss_total_9 = np.full((Nsj*9),np.nan)
phq_score_9 = np.full((Nsj*9),np.nan)
bhs_total_9 = np.full((Nsj*9),np.nan)
pvss1_9 = np.full((Nsj*9),np.nan)
pvss2_9 = np.full((Nsj*9),np.nan)
pvss3_9 = np.full((Nsj*9),np.nan)
pvss4_9 = np.full((Nsj*9),np.nan)
pvss5_9 = np.full((Nsj*9),np.nan)
pvss6_9 = np.full((Nsj*9),np.nan)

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
    pvss_total_9[sj*9:(sj*9)+3]=pvss_total[sj]
    pvss_total_9[(sj*9)+3:(sj*9)+6]=pvss_total[sj]
    pvss_total_9[(sj*9)+6:(sj*9)+9]=pvss_total[sj]
    phq_score_9[sj*9:(sj*9)+3]=phq_score[sj]
    phq_score_9[(sj*9)+3:(sj*9)+6]=phq_score[sj]
    phq_score_9[(sj*9)+6:(sj*9)+9]=phq_score[sj]
    bhs_total_9[sj*9:(sj*9)+3]=bhs_total[sj]
    bhs_total_9[(sj*9)+3:(sj*9)+6]=bhs_total[sj]
    bhs_total_9[(sj*9)+6:(sj*9)+9]=bhs_total[sj]

for sj in range(Nsj):
    pvss1_9[sj*9:(sj*9)+3]=pvss_score[sj,0]
    pvss1_9[(sj*9)+3:(sj*9)+6]=pvss_score[sj,0]
    pvss1_9[(sj*9)+6:(sj*9)+9]=pvss_score[sj,0]
    pvss2_9[sj*9:(sj*9)+3]=pvss_score[sj,1]
    pvss2_9[(sj*9)+3:(sj*9)+6]=pvss_score[sj,1]
    pvss2_9[(sj*9)+6:(sj*9)+9]=pvss_score[sj,1]
    pvss3_9[sj*9:(sj*9)+3]=pvss_score[sj,2]
    pvss3_9[(sj*9)+3:(sj*9)+6]=pvss_score[sj,2]
    pvss3_9[(sj*9)+6:(sj*9)+9]=pvss_score[sj,2]
    pvss4_9[sj*9:(sj*9)+3]=pvss_score[sj,3]
    pvss4_9[(sj*9)+3:(sj*9)+6]=pvss_score[sj,3]
    pvss4_9[(sj*9)+6:(sj*9)+9]=pvss_score[sj,3]
    pvss5_9[sj*9:(sj*9)+3]=pvss_score[sj,4]
    pvss5_9[(sj*9)+3:(sj*9)+6]=pvss_score[sj,4]
    pvss5_9[(sj*9)+6:(sj*9)+9]=pvss_score[sj,4]
    pvss6_9[sj*9:(sj*9)+3]=pvss_score[sj,5]
    pvss6_9[(sj*9)+3:(sj*9)+6]=pvss_score[sj,5]
    pvss6_9[(sj*9)+6:(sj*9)+9]=pvss_score[sj,5]
    

z_data_9 = np.column_stack((X_progress,y_pleasure,np.reshape(z_pleasure,(Nsj*9)),np.reshape(post_distance,(Nsj*9)),np.reshape(z_post_distance,(Nsj*9)),reward_9,motivation_9,duration_9,preSubj_9,preObj_9,preProg_9,pvss_total_9,pvss1_9,pvss2_9,pvss3_9,pvss4_9,pvss5_9,pvss6_9,phq_score_9,bhs_total_9,group_sj))
z_data_9_df = pandas.DataFrame(z_data_9,columns=['progress','pleasure','z_pleasure','post_distance','z_post_distance','reward','motivation','duration','distanceSub','distanceObj','preProgress','pvss','pvss1','pvss2','pvss3','pvss4','pvss5','pvss6','phq','bhs','sjId'])
z_data_9_df.to_csv('data_9_rep.csv')






