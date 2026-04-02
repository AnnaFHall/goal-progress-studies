#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Created on Fri Aug 16 12:08:40 2024

@author: anna
"""

"""
Key:
    Reward structures - sum (add/a), product (prod/p), euclidian (euc/e). 
    Progress - absolute (a), local (l), normalised (n), single (s)
    Dimensions - 0 and 1
"""

import json
import numpy as np
import pandas as pd
import math

#open and load data from exported file
f= open('all_data.json', 'r')
data = json.load(f)

#load demographics to filter completed submissions
df = pd.read_csv('demographics_rep.csv')

datas = []
sj_ids = []

data = data['__collections__']['version_3']
final_sjId = []

#append IDs of completed submissions to list to select correct data
for i in range(len(df)):
    if df['Completion code'][i]=='C1GN82NW':
        final_sjId.append(df['Participant id'][i])
    else:
        continue

for i in data:
    sj_ids.append(i)


for i in sj_ids:
    if data[i]['subjectID_prolific'] in final_sjId:
        datas.append(data[i]['__collections__']['taskdata']['data'])
   
#final number of subjects for analysis
N = len(datas)

#sort pleasure ratings for each trial type and states in which those ratings occurred into independent arrays
pleasure_single = np.full((N,19),np.nan)
pleasure_add = np.full((N,42),np.nan)
pleasure_prod = np.full((N,42),np.nan)
pleasure_euc = np.full((N,42),np.nan)
state_single = np.full((N,19),np.nan)
state_add_0 = np.full((N,42),np.nan)
state_prod_0 = np.full((N,42),np.nan)
state_euc_0 = np.full((N,42),np.nan)
state_add_1 = np.full((N,42),np.nan)
state_prod_1 = np.full((N,42),np.nan)
state_euc_1 = np.full((N,42),np.nan)
        
for i in range(N):
    pos_a = 0
    pos_p = 0  
    pos_e = 0
    for j in range(len(datas[i]['pleasure_rating'])):
        if datas[i]['pleasure_reward'][j]==9:
            if isinstance(datas[i]['pleasure_rating'][j],int): 
                pleasure_single[i,j]=datas[i]['pleasure_rating'][j]
                state_single[i,j]=8-int(datas[i]['pleasure_state'][j])
        elif datas[i]['pleasure_reward'][j]==0:
            if isinstance(datas[i]['pleasure_rating'][j],int): 
                pleasure_add[i,pos_a]=datas[i]['pleasure_rating'][j]
                state = datas[i]['pleasure_state'][j].split(',')
                state_add_0[i,pos_a]=8-int(state[0])
                state_add_1[i,pos_a]=8-int(state[1])
            pos_a+=1
        elif datas[i]['pleasure_reward'][j]==1:
            if isinstance(datas[i]['pleasure_rating'][j],int): 
                pleasure_prod[i,pos_p]=datas[i]['pleasure_rating'][j]
                state = datas[i]['pleasure_state'][j].split(',')
                state_prod_0[i,pos_p]=8-int(state[0])
                state_prod_1[i,pos_p]=8-int(state[1])
            pos_p+=1
        elif datas[i]['pleasure_reward'][j]==2:
            if isinstance(datas[i]['pleasure_rating'][j],int): 
                pleasure_euc[i,pos_e]=datas[i]['pleasure_rating'][j]
                state = datas[i]['pleasure_state'][j].split(',')
                state_euc_0[i,pos_e]=8-int(state[0])
                state_euc_1[i,pos_e]=8-int(state[1])
            pos_e+=1

z_pleasure_add = np.full((N,42),np.nan)
z_pleasure_prod = np.full((N,42),np.nan)
z_pleasure_euc = np.full((N,42),np.nan)

for sj in range(N):
    z_pleasure_add[sj,np.where(pleasure_add[sj]>=0)[0]] = (pleasure_add[sj,np.where(pleasure_add[sj]>=0)[0]]-np.mean(pleasure_add[sj,np.where(pleasure_add[sj]>=0)[0]]))/np.std(pleasure_add[sj,np.where(pleasure_add[sj]>=0)[0]])
    z_pleasure_prod[sj,np.where(pleasure_prod[sj]>=0)[0]] = (pleasure_prod[sj,np.where(pleasure_prod[sj]>=0)[0]]-np.mean(pleasure_prod[sj,np.where(pleasure_prod[sj]>=0)[0]]))/np.std(pleasure_prod[sj,np.where(pleasure_prod[sj]>=0)[0]])
    z_pleasure_euc[sj,np.where(pleasure_euc[sj]>=0)[0]] = (pleasure_euc[sj,np.where(pleasure_euc[sj]>=0)[0]]-np.mean(pleasure_euc[sj,np.where(pleasure_euc[sj]>=0)[0]]))/np.std(pleasure_euc[sj,np.where(pleasure_euc[sj]>=0)[0]])


#for each sj and structure, we make a 12x12 matrix to represent the state space, with pleasure ratings at each state
z_add = np.full((N,9,9),np.nan)
for sj in range(N):
    for i in range(len(z_pleasure_add[sj])):
        if state_add_0[sj,i]>=0:
            z_add[sj,int(state_add_0[sj,i]),int(state_add_1[sj,i])]=z_pleasure_add[sj,i]
        else:
            continue

z_prod = np.full((N,9,9),np.nan)
for sj in range(N):
    for i in range(len(z_pleasure_prod[sj])):
        if state_prod_0[sj,i]>=0:
            z_prod[sj,int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]=z_pleasure_prod[sj,i]
        else:
            continue
        
z_euc = np.full((N,9,9),np.nan)
for sj in range(N):
    for i in range(len(z_pleasure_euc[sj])):
        if state_euc_0[sj,i]>=0:
            z_euc[sj,int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]=z_pleasure_euc[sj,i]
        else:
            continue
        
z_add_collapsed = np.full((N,9,9),np.nan)
for sj in range(N):
    for i in range(len(z_pleasure_add[sj])):
        if state_add_0[sj,i]>=0:
            if state_add_1[sj,i]>state_add_0[sj,i]:
                z_add_collapsed[sj,int(state_add_1[sj,i]),int(state_add_0[sj,i])]=z_pleasure_add[sj,i]
            else:
                z_add_collapsed[sj,int(state_add_0[sj,i]),int(state_add_1[sj,i])]=z_pleasure_add[sj,i]
        else:
            continue
        
z_prod_collapsed = np.full((N,9,9),np.nan)
for sj in range(N):
    for i in range(len(z_pleasure_prod[sj])):
        if state_prod_0[sj,i]>=0:
            if state_prod_1[sj,i]>state_prod_0[sj,i]:
                z_prod_collapsed[sj,int(state_prod_1[sj,i]),int(state_prod_0[sj,i])]=z_pleasure_prod[sj,i]
            else:
                z_prod_collapsed[sj,int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]=z_pleasure_prod[sj,i]
        else:
            continue

z_euc_collapsed = np.full((N,9,9),np.nan)
for sj in range(N):
    for i in range(len(z_pleasure_euc[sj])):
        if state_euc_0[sj,i]>=0:
            if state_euc_1[sj,i]>state_euc_0[sj,i]:
                z_euc_collapsed[sj,int(state_euc_1[sj,i]),int(state_euc_0[sj,i])]=z_pleasure_euc[sj,i]
            else:
                z_euc_collapsed[sj,int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]=z_pleasure_euc[sj,i]
        else:
            continue


#generate matrix to determine which states contain data
z_add_accept = np.full((N,9,9),np.nan)
z_prod_accept = np.full((N,9,9),np.nan)
z_euc_accept = np.full((N,9,9),np.nan)

for sj in range(N):
    for i in range(9):
        for j in range(9):
            if z_add[sj,i,j]>=0:
                z_add_accept[sj,i,j]=1
            else:
                z_add_accept[sj,i,j]=0
            if z_prod[sj,i,j]>=0:
                z_prod_accept[sj,i,j]=1
            else:
                z_prod_accept[sj,i,j]=0
            if z_euc[sj,i,j]>=0:
                z_euc_accept[sj,i,j]=1
            else:
                z_euc_accept[sj,i,j]=0

z_add_accept_collapsed = np.full((N,9,9),np.nan)
z_prod_accept_collapsed = np.full((N,9,9),np.nan)
z_euc_accept_collapsed = np.full((N,9,9),np.nan)

for sj in range(N):
    for i in range(9):
        for j in range(9):
            if z_add_collapsed[sj,i,j]>=0:
                z_add_accept_collapsed[sj,i,j]=1
            else:
                z_add_accept_collapsed[sj,i,j]=0
            if z_prod_collapsed[sj,i,j]>=0:
                z_prod_accept_collapsed[sj,i,j]=1
            else:
                z_prod_accept_collapsed[sj,i,j]=0
            if z_euc_collapsed[sj,i,j]>=0:
                z_euc_accept_collapsed[sj,i,j]=1
            else:
                z_euc_accept_collapsed[sj,i,j]=0

#average ratings at each state across subjects
z_add_av = np.full((9,9),np.nan)
z_prod_av = np.full((9,9),np.nan)
z_euc_av = np.full((9,9),np.nan)

for i in range(9):
    for j in range(9):
        z_add_av[i,j]=np.mean(z_add[np.where(z_add_accept[:,i,j]==1)[0],i,j])
        z_prod_av[i,j]=np.mean(z_prod[np.where(z_prod_accept[:,i,j]==1)[0],i,j])
        z_euc_av[i,j]=np.mean(z_euc[np.where(z_euc_accept[:,i,j]==1)[0],i,j])
        
z_add_av_collapsed = np.full((9,9),np.nan)
z_prod_av_collapsed = np.full((9,9),np.nan)
z_euc_av_collapsed = np.full((9,9),np.nan)

for i in range(9):
    for j in range(9):
        z_add_av_collapsed[i,j]=np.mean(z_add_collapsed[np.where(z_add_accept_collapsed[:,i,j]==1)[0],i,j])
        z_prod_av_collapsed[i,j]=np.mean(z_prod_collapsed[np.where(z_prod_accept_collapsed[:,i,j]==1)[0],i,j])
        z_euc_av_collapsed[i,j]=np.mean(z_euc_collapsed[np.where(z_euc_accept_collapsed[:,i,j]==1)[0],i,j])
        


#compute the actual state space reward function for each structure
x = np.linspace(0,25,26)
y = np.linspace(0,25,26)
X,Y = np.meshgrid(x,y)
z1 = np.add(X,Y)
z2 = np.multiply(X,Y)
z3=np.zeros((13,13))
for i in range(13):
    for j in range(13):
        z3[i,j]=math.sqrt((X[i,j])**2+(Y[i,j])**2)
        

#compute matrices for each form of 'progress' for each structure
progress_add_a = np.full((N,42),np.nan)
progress_add_n = np.full((N,42),np.nan)
progress_add_l = np.full((N,42),np.nan)
progress_add_a_prod = np.full((N,42),np.nan)
progress_add_n_prod = np.full((N,42),np.nan)
progress_add_l_prod = np.full((N,42),np.nan)
progress_add_a_euc = np.full((N,42),np.nan)
progress_add_n_euc = np.full((N,42),np.nan)
progress_add_l_euc = np.full((N,42),np.nan)
progress_add_0_a = np.full((N,42),np.nan)
progress_add_0_n = np.full((N,42),np.nan)
progress_add_0_l = np.full((N,42),np.nan)
progress_add_1_a = np.full((N,42),np.nan)
progress_add_1_n = np.full((N,42),np.nan)
progress_add_1_l = np.full((N,42),np.nan)
progress_prod_a = np.full((N,42),np.nan)
progress_prod_n = np.full((N,42),np.nan)
progress_prod_l = np.full((N,42),np.nan)
progress_prod_a_add = np.full((N,42),np.nan)
progress_prod_n_add = np.full((N,42),np.nan)
progress_prod_l_add = np.full((N,42),np.nan)
progress_prod_a_euc = np.full((N,42),np.nan)
progress_prod_n_euc = np.full((N,42),np.nan)
progress_prod_l_euc = np.full((N,42),np.nan)
progress_prod_0_a = np.full((N,42),np.nan)
progress_prod_0_n = np.full((N,42),np.nan)
progress_prod_0_l = np.full((N,42),np.nan)
progress_prod_1_a = np.full((N,42),np.nan)
progress_prod_1_n = np.full((N,42),np.nan)
progress_prod_1_l = np.full((N,42),np.nan)
progress_euc_a = np.full((N,42),np.nan)
progress_euc_n = np.full((N,42),np.nan)
progress_euc_l = np.full((N,42),np.nan)
progress_euc_a_add = np.full((N,42),np.nan)
progress_euc_n_add = np.full((N,42),np.nan)
progress_euc_l_add = np.full((N,42),np.nan)
progress_euc_a_prod = np.full((N,42),np.nan)
progress_euc_n_prod = np.full((N,42),np.nan)
progress_euc_l_prod = np.full((N,42),np.nan)
progress_euc_0_a = np.full((N,42),np.nan)
progress_euc_0_n = np.full((N,42),np.nan)
progress_euc_0_l = np.full((N,42),np.nan)
progress_euc_1_a = np.full((N,42),np.nan)
progress_euc_1_n = np.full((N,42),np.nan)
progress_euc_1_l = np.full((N,42),np.nan)
state_add = np.full((N,42),np.nan)
state_prod = np.full((N,42),np.nan)
state_euc = np.full((N,42),np.nan)

#normalised (z-scored) progress as well as unnormalised values
z_progress_add_a = np.full((N,42),np.nan)
z_progress_add_n = np.full((N,42),np.nan)
z_progress_add_l = np.full((N,42),np.nan)
z_progress_add_a_prod = np.full((N,42),np.nan)
z_progress_add_n_prod = np.full((N,42),np.nan)
z_progress_add_l_prod = np.full((N,42),np.nan)
z_progress_add_a_euc = np.full((N,42),np.nan)
z_progress_add_n_euc = np.full((N,42),np.nan)
z_progress_add_l_euc = np.full((N,42),np.nan)
z_progress_add_0_a = np.full((N,42),np.nan)
z_progress_add_0_n = np.full((N,42),np.nan)
z_progress_add_0_l = np.full((N,42),np.nan)
z_progress_add_1_a = np.full((N,42),np.nan)
z_progress_add_1_n = np.full((N,42),np.nan)
z_progress_add_1_l = np.full((N,42),np.nan)
z_progress_prod_a = np.full((N,42),np.nan)
z_progress_prod_n = np.full((N,42),np.nan)
z_progress_prod_l = np.full((N,42),np.nan)
z_progress_prod_a_add = np.full((N,42),np.nan)
z_progress_prod_n_add = np.full((N,42),np.nan)
z_progress_prod_l_add = np.full((N,42),np.nan)
z_progress_prod_a_euc = np.full((N,42),np.nan)
z_progress_prod_n_euc = np.full((N,42),np.nan)
z_progress_prod_l_euc = np.full((N,42),np.nan)
z_progress_prod_0_a = np.full((N,42),np.nan)
z_progress_prod_0_n = np.full((N,42),np.nan)
z_progress_prod_0_l = np.full((N,42),np.nan)
z_progress_prod_1_a = np.full((N,42),np.nan)
z_progress_prod_1_n = np.full((N,42),np.nan)
z_progress_prod_1_l = np.full((N,42),np.nan)
z_progress_euc_a = np.full((N,42),np.nan)
z_progress_euc_n = np.full((N,42),np.nan)
z_progress_euc_l = np.full((N,42),np.nan)
z_progress_euc_a_add = np.full((N,42),np.nan)
z_progress_euc_n_add = np.full((N,42),np.nan)
z_progress_euc_l_add = np.full((N,42),np.nan)
z_progress_euc_a_prod = np.full((N,42),np.nan)
z_progress_euc_n_prod = np.full((N,42),np.nan)
z_progress_euc_l_prod = np.full((N,42),np.nan)
z_progress_euc_0_a = np.full((N,42),np.nan)
z_progress_euc_0_n = np.full((N,42),np.nan)
z_progress_euc_0_l = np.full((N,42),np.nan)
z_progress_euc_1_a = np.full((N,42),np.nan)
z_progress_euc_1_n = np.full((N,42),np.nan)
z_progress_euc_1_l = np.full((N,42),np.nan)

progress_single_a = np.full((N,19),np.nan)
progress_single_n = np.full((N,19),np.nan)
progress_single_l = np.full((N,19),np.nan)
z_progress_single_a = np.full((N,19),np.nan)
z_progress_single_n = np.full((N,19),np.nan)
z_progress_single_l = np.full((N,19),np.nan)


for sj in range(N):
    for i in range(19):
        if state_single[sj,i]>=0:
            if i==0 or state_single[sj,i]<state_single[sj,i-1]:
                progress_single_a[sj,i]=state_single[sj,i]
                progress_single_n[sj,i]=state_single[sj,i]/16
                progress_single_l[sj,i]=state_single[sj,i]/16
            else:
                progress_single_a[sj,i]=state_single[sj,i]-state_single[sj,i-1]
                progress_single_n[sj,i]=(state_single[sj,i]-state_single[sj,i-1])/16
                progress_single_l[sj,i]=(state_single[sj,i]-state_single[sj,i-1])/(16-state_single[sj,i-1])

accept_single = np.zeros((N,19))
for sj in range(N):
    for i in range(19):
        if progress_single_a[sj,i]>=0:
            accept_single[sj,i]=1
        else:
            continue
        
z_pleasure_single = np.full((N,19),np.nan)
for sj in range(N):
    z_pleasure_single[sj,np.where(accept_single[sj]==1)[0]] = (pleasure_single[sj,np.where(accept_single[sj]==1)[0]]-np.mean(pleasure_single[sj,np.where(accept_single[sj]==1)[0]]))/np.std(pleasure_single[sj,np.where(accept_single[sj]==1)[0]])
   

for sj in range(N):
    z_progress_single_a[sj]=(progress_single_a[sj]-np.mean(progress_single_a[sj,np.where(accept_single[sj]==1)[0]]))/np.std(progress_single_a[sj,np.where(accept_single[sj]==1)[0]])
    z_progress_single_l[sj]=(progress_single_l[sj]-np.mean(progress_single_l[sj,np.where(accept_single[sj]==1)[0]]))/np.std(progress_single_l[sj,np.where(accept_single[sj]==1)[0]])
    z_progress_single_n[sj]=(progress_single_n[sj]-np.mean(progress_single_n[sj,np.where(accept_single[sj]==1)[0]]))/np.std(progress_single_n[sj,np.where(accept_single[sj]==1)[0]])
             

for sj in range(N):
    for i in range(42):
        if state_add_0[sj,i]>=0 and state_add_0[sj,i-1]>=0:
            state_add[sj,i]=z1[int(state_add_0[sj,i]),int(state_add_1[sj,i])]
            if i==0 or state_add_0[sj,i]<state_add_0[sj,i-1] or state_add_1[sj,i]<state_add_1[sj,i-1]:
                progress_add_a[sj,i]=z1[int(state_add_0[sj,i]),int(state_add_1[sj,i])]
                progress_add_a_prod[sj,i]=z2[int(state_add_0[sj,i]),int(state_add_1[sj,i])]
                progress_add_a_euc[sj,i]=z3[int(state_add_0[sj,i]),int(state_add_1[sj,i])]
                progress_add_n[sj,i]=z1[int(state_add_0[sj,i]),int(state_add_1[sj,i])]/z1[8,8]
                progress_add_n_prod[sj,i]=z2[int(state_add_0[sj,i]),int(state_add_1[sj,i])]/z2[8,8]
                progress_add_n_euc[sj,i]=z3[int(state_add_0[sj,i]),int(state_add_1[sj,i])]/z3[8,8]
                progress_add_l[sj,i]=z1[int(state_add_0[sj,i]),int(state_add_1[sj,i])]/z1[8,8]
                progress_add_l_prod[sj,i]=z2[int(state_add_0[sj,i]),int(state_add_1[sj,i])]/z2[8,8]
                progress_add_l_euc[sj,i]=z3[int(state_add_0[sj,i]),int(state_add_1[sj,i])]/z3[8,8]
                progress_add_0_a[sj,i]=state_add_0[sj,i]
                progress_add_1_a[sj,i]=state_add_1[sj,i]
                progress_add_0_n[sj,i]=state_add_0[sj,i]/8
                progress_add_1_n[sj,i]=state_add_1[sj,i]/8
                progress_add_0_l[sj,i]=state_add_0[sj,i]/8
                progress_add_1_l[sj,i]=state_add_1[sj,i]/8
            else:
                progress_add_a[sj,i]=z1[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z1[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])]
                progress_add_a_prod[sj,i]=z2[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z2[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])]
                progress_add_a_euc[sj,i]=z3[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z3[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])]
                progress_add_n[sj,i]=(z1[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z1[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])/z1[8,8]
                progress_add_n_prod[sj,i]=(z2[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z2[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])/z2[8,8]
                progress_add_n_euc[sj,i]=(z3[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z3[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])/z3[8,8]
                progress_add_l[sj,i]=(z1[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z1[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])/(24-z1[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])
                progress_add_l_prod[sj,i]=(z2[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z2[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])/(z2[8,8]-z2[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])
                progress_add_l_euc[sj,i]=(z3[int(state_add_0[sj,i]),int(state_add_1[sj,i])]-z3[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])/(z3[8,8]-z3[int(state_add_0[sj,i-1]),int(state_add_1[sj,i-1])])
                progress_add_0_a[sj,i]=state_add_0[sj,i]-state_add_0[sj,i-1]
                progress_add_1_a[sj,i]=state_add_1[sj,i]-state_add_1[sj,i-1]
                progress_add_0_n[sj,i]=(state_add_0[sj,i]-state_add_0[sj,i-1])/8
                progress_add_1_n[sj,i]=(state_add_1[sj,i]-state_add_1[sj,i-1])/8
                progress_add_0_l[sj,i]=(state_add_0[sj,i]-state_add_0[sj,i-1])/(8-state_add_0[sj,i-1])
                progress_add_1_l[sj,i]=(state_add_1[sj,i]-state_add_1[sj,i-1])/(8-state_add_1[sj,i-1])

for sj in range(N):
    for i in range(42):
        if state_prod_0[sj,i]>=0 and state_prod_0[sj,i-1]>=0:
            state_prod[sj,i]=z2[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]
            if i==0 or state_prod_0[sj,i]<state_prod_0[sj,i-1] or state_prod_1[sj,i]<state_prod_1[sj,i-1]:
                progress_prod_a[sj,i]=z2[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]
                progress_prod_a_add[sj,i]=z1[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]
                progress_prod_a_euc[sj,i]=z3[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]
                progress_prod_n[sj,i]=z2[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]/z2[8,8]
                progress_prod_n_add[sj,i]=z1[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]/z1[8,8]
                progress_prod_n_euc[sj,i]=z3[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]/z3[8,8]
                progress_prod_l[sj,i]=z2[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]/z2[8,8]
                progress_prod_l_add[sj,i]=z1[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]/z1[8,8]
                progress_prod_l_euc[sj,i]=z3[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]/z3[8,8]
                progress_prod_0_a[sj,i]=state_prod_0[sj,i]
                progress_prod_1_a[sj,i]=state_prod_1[sj,i]
                progress_prod_0_n[sj,i]=state_prod_0[sj,i]/8
                progress_prod_1_n[sj,i]=state_prod_1[sj,i]/8
                progress_prod_0_l[sj,i]=state_prod_0[sj,i]/8
                progress_prod_1_l[sj,i]=state_prod_1[sj,i]/8
            else:
                progress_prod_a[sj,i]=z2[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z2[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])]
                progress_prod_a_add[sj,i]=z1[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z1[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])]
                progress_prod_a_euc[sj,i]=z3[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z3[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])]
                progress_prod_n[sj,i]=(z2[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z2[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])/z2[8,8]
                progress_prod_n_add[sj,i]=(z1[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z1[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])/z1[8,8]
                progress_prod_n_euc[sj,i]=(z3[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z3[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])/z3[8,8]
                progress_prod_l[sj,i]=(z2[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z2[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])/(z2[8,8]-z2[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])
                progress_prod_l_add[sj,i]=(z1[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z1[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])/(z1[8,8]-z1[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])
                progress_prod_l_euc[sj,i]=(z3[int(state_prod_0[sj,i]),int(state_prod_1[sj,i])]-z3[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])/(z3[8,8]-z3[int(state_prod_0[sj,i-1]),int(state_prod_1[sj,i-1])])
                progress_prod_0_a[sj,i]=state_prod_0[sj,i]-state_prod_0[sj,i-1]
                progress_prod_1_a[sj,i]=state_prod_1[sj,i]-state_prod_1[sj,i-1]
                progress_prod_0_n[sj,i]=(state_prod_0[sj,i]-state_prod_0[sj,i-1])/8
                progress_prod_1_n[sj,i]=(state_prod_1[sj,i]-state_prod_1[sj,i-1])/8
                progress_prod_0_l[sj,i]=(state_prod_0[sj,i]-state_prod_0[sj,i-1])/(8-state_prod_0[sj,i-1])
                progress_prod_1_l[sj,i]=(state_prod_1[sj,i]-state_prod_1[sj,i-1])/(8-state_prod_1[sj,i-1])

for sj in range(N):
    for i in range(42):
        if state_euc_0[sj,i]>=0 and state_euc_0[sj,i-1]>=0:
            state_euc[sj,i]=z3[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]
            if i==0 or state_euc_0[sj,i]<state_euc_0[sj,i-1] or state_euc_1[sj,i]<state_euc_1[sj,i-1]:
                progress_euc_a[sj,i]=z3[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]
                progress_euc_a_add[sj,i]=z1[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]
                progress_euc_a_prod[sj,i]=z2[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]
                progress_euc_n[sj,i]=z3[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]/z3[8,8]
                progress_euc_n_add[sj,i]=z1[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]/z1[8,8]
                progress_euc_n_prod[sj,i]=z2[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]/z2[8,8]
                progress_euc_l[sj,i]=z3[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]/z3[8,8]
                progress_euc_l_add[sj,i]=z1[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]/z1[8,8]
                progress_euc_l_prod[sj,i]=z2[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]/z2[8,8]
                progress_euc_0_a[sj,i]=state_euc_0[sj,i]
                progress_euc_1_a[sj,i]=state_euc_1[sj,i]
                progress_euc_0_n[sj,i]=state_euc_0[sj,i]/8
                progress_euc_1_n[sj,i]=state_euc_1[sj,i]/8
                progress_euc_0_l[sj,i]=state_euc_0[sj,i]/8
                progress_euc_1_l[sj,i]=state_euc_1[sj,i]/8
            else:
                progress_euc_a[sj,i]=z3[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z3[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])]
                progress_euc_a_add[sj,i]=z1[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z1[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])]
                progress_euc_a_prod[sj,i]=z2[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z2[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])]
                progress_euc_n[sj,i]=(z3[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z3[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])/z3[8,8]
                progress_euc_n_add[sj,i]=(z1[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z1[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])/z1[8,8]
                progress_euc_n_prod[sj,i]=(z2[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z2[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])/z2[8,8]
                progress_euc_l[sj,i]=(z3[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z3[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])/(z3[8,8]-z3[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])
                progress_euc_l_add[sj,i]=(z1[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z1[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])/(z1[8,8]-z1[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])
                progress_euc_l_prod[sj,i]=(z2[int(state_euc_0[sj,i]),int(state_euc_1[sj,i])]-z2[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])/(z2[8,8]-z2[int(state_euc_0[sj,i-1]),int(state_euc_1[sj,i-1])])
                progress_euc_0_a[sj,i]=state_euc_0[sj,i]-state_euc_0[sj,i-1]
                progress_euc_1_a[sj,i]=state_euc_1[sj,i]-state_euc_1[sj,i-1]
                progress_euc_0_n[sj,i]=(state_euc_0[sj,i]-state_euc_0[sj,i-1])/8
                progress_euc_1_n[sj,i]=(state_euc_1[sj,i]-state_euc_1[sj,i-1])/8
                progress_euc_0_l[sj,i]=(state_euc_0[sj,i]-state_euc_0[sj,i-1])/(8-state_euc_0[sj,i-1])
                progress_euc_1_l[sj,i]=(state_euc_1[sj,i]-state_euc_1[sj,i-1])/(8-state_euc_1[sj,i-1])

accept_add = np.zeros((N,42))
accept_prod = np.zeros((N,42))
accept_euc = np.zeros((N,42))
for sj in range(N):
    for i in range(42):
        if progress_add_a[sj,i]>=0 and pleasure_add[sj,i]>=0:
            accept_add[sj,i]=1
        if progress_prod_a[sj,i]>=0 and pleasure_prod[sj,i]>=0:
            accept_prod[sj,i]=1
        if progress_euc_a[sj,i]>=0 and pleasure_euc[sj,i]>=0:
            accept_euc[sj,i]=1

for sj in range(N):
    z_progress_add_a[sj]=(progress_add_a[sj]-np.mean(progress_add_a[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_a[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_n[sj]=(progress_add_n[sj]-np.mean(progress_add_n[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_n[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_l[sj]=(progress_add_l[sj]-np.mean(progress_add_l[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_l[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_a_prod[sj]=(progress_add_a_prod[sj]-np.mean(progress_add_a_prod[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_a_prod[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_n_prod[sj]=(progress_add_n_prod[sj]-np.mean(progress_add_n_prod[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_n_prod[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_l_prod[sj]=(progress_add_l_prod[sj]-np.mean(progress_add_l_prod[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_l_prod[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_a_euc[sj]=(progress_add_a_euc[sj]-np.mean(progress_add_a_euc[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_a_euc[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_n_euc[sj]=(progress_add_n_euc[sj]-np.mean(progress_add_n_euc[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_n_euc[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_add_l_euc[sj]=(progress_add_l_euc[sj]-np.mean(progress_add_l_euc[sj,np.where(accept_add[sj]==1)[0]]))/np.std(progress_add_l_euc[sj,np.where(accept_add[sj]==1)[0]])
    z_progress_prod_a[sj]=(progress_prod_a[sj]-np.mean(progress_prod_a[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_a[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_n[sj]=(progress_prod_n[sj]-np.mean(progress_prod_n[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_n[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_l[sj]=(progress_prod_l[sj]-np.mean(progress_prod_l[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_l[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_a_add[sj]=(progress_prod_a_add[sj]-np.mean(progress_prod_a_add[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_a_add[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_n_add[sj]=(progress_prod_n_add[sj]-np.mean(progress_prod_n_add[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_n_add[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_l_add[sj]=(progress_prod_l_add[sj]-np.mean(progress_prod_l_add[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_l_add[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_a_euc[sj]=(progress_prod_a_euc[sj]-np.mean(progress_prod_a_euc[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_a_euc[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_n_euc[sj]=(progress_prod_n_euc[sj]-np.mean(progress_prod_n_euc[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_n_euc[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_prod_l_euc[sj]=(progress_prod_l_euc[sj]-np.mean(progress_prod_l_euc[sj,np.where(accept_prod[sj]==1)[0]]))/np.std(progress_prod_l_euc[sj,np.where(accept_prod[sj]==1)[0]])
    z_progress_euc_a[sj]=(progress_euc_a[sj]-np.mean(progress_euc_a[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_a[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_n[sj]=(progress_euc_n[sj]-np.mean(progress_euc_n[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_n[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_l[sj]=(progress_euc_l[sj]-np.mean(progress_euc_l[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_l[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_a_prod[sj]=(progress_euc_a_prod[sj]-np.mean(progress_euc_a_prod[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_a_prod[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_n_prod[sj]=(progress_euc_n_prod[sj]-np.mean(progress_euc_n_prod[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_n_prod[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_l_prod[sj]=(progress_euc_l_prod[sj]-np.mean(progress_euc_l_prod[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_l_prod[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_a_add[sj]=(progress_euc_a_add[sj]-np.mean(progress_euc_a_add[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_a_add[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_n_add[sj]=(progress_euc_n_add[sj]-np.mean(progress_euc_n_add[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_n_add[sj,np.where(accept_euc[sj]==1)[0]])
    z_progress_euc_l_add[sj]=(progress_euc_l_add[sj]-np.mean(progress_euc_l_add[sj,np.where(accept_euc[sj]==1)[0]]))/np.std(progress_euc_l_add[sj,np.where(accept_euc[sj]==1)[0]])

accept_add_0 = np.zeros((N,42))
accept_prod_0 = np.zeros((N,42))
accept_euc_0 = np.zeros((N,42))
for sj in range(N):
    for i in range(42):
        if progress_add_0_a[sj,i]>=0:
            accept_add_0[sj,i]=1
        if progress_prod_0_a[sj,i]>=0:
            accept_prod_0[sj,i]=1
        if progress_euc_0_a[sj,i]>=0:
            accept_euc_0[sj,i]=1

accept_add_0_l = np.zeros((N,42))
accept_prod_0_l = np.zeros((N,42))
accept_euc_0_l = np.zeros((N,42))
for sj in range(N):
    for i in range(42):
        if progress_add_0_l[sj,i]>=0:
            accept_add_0_l[sj,i]=1
        if progress_prod_0_l[sj,i]>=0:
            accept_prod_0_l[sj,i]=1
        if progress_euc_0_l[sj,i]>=0:
            accept_euc_0_l[sj,i]=1


for sj in range(N):
    z_progress_add_0_a[sj]=(progress_add_0_a[sj]-np.mean(progress_add_0_a[sj,np.where(accept_add_0[sj]==1)[0]]))/np.std(progress_add_0_a[sj,np.where(accept_add_0[sj]==1)[0]])
    z_progress_add_0_l[sj]=(progress_add_0_l[sj]-np.mean(progress_add_0_l[sj,np.where(accept_add_0_l[sj]==1)[0]]))/np.std(progress_add_0_l[sj,np.where(accept_add_0_l[sj]==1)[0]])
    z_progress_add_0_n[sj]=(progress_add_0_n[sj]-np.mean(progress_add_0_n[sj,np.where(accept_add_0[sj]==1)[0]]))/np.std(progress_add_0_n[sj,np.where(accept_add_0[sj]==1)[0]])
    z_progress_add_1_a[sj]=(progress_add_1_a[sj]-np.mean(progress_add_1_a[sj,np.where(accept_add_0[sj]==1)[0]]))/np.std(progress_add_1_a[sj,np.where(accept_add_0[sj]==1)[0]])
    z_progress_add_1_l[sj]=(progress_add_1_l[sj]-np.mean(progress_add_1_l[sj,np.where(accept_add_0_l[sj]==1)[0]]))/np.std(progress_add_1_l[sj,np.where(accept_add_0_l[sj]==1)[0]])
    z_progress_add_1_n[sj]=(progress_add_1_n[sj]-np.mean(progress_add_1_n[sj,np.where(accept_add_0[sj]==1)[0]]))/np.std(progress_add_1_n[sj,np.where(accept_add_0[sj]==1)[0]])
    z_progress_prod_0_a[sj]=(progress_prod_0_a[sj]-np.mean(progress_prod_0_a[sj,np.where(accept_prod_0[sj]==1)[0]]))/np.std(progress_prod_0_a[sj,np.where(accept_prod_0[sj]==1)[0]])
    z_progress_prod_0_l[sj]=(progress_prod_0_l[sj]-np.mean(progress_prod_0_l[sj,np.where(accept_prod_0_l[sj]==1)[0]]))/np.std(progress_prod_0_l[sj,np.where(accept_prod_0_l[sj]==1)[0]])
    z_progress_prod_0_n[sj]=(progress_prod_0_n[sj]-np.mean(progress_prod_0_n[sj,np.where(accept_prod_0[sj]==1)[0]]))/np.std(progress_prod_0_n[sj,np.where(accept_prod_0[sj]==1)[0]])
    z_progress_prod_1_a[sj]=(progress_prod_1_a[sj]-np.mean(progress_prod_1_a[sj,np.where(accept_prod_0[sj]==1)[0]]))/np.std(progress_prod_1_a[sj,np.where(accept_prod_0[sj]==1)[0]])
    z_progress_prod_1_l[sj]=(progress_prod_1_l[sj]-np.mean(progress_prod_1_l[sj,np.where(accept_prod_0_l[sj]==1)[0]]))/np.std(progress_prod_1_l[sj,np.where(accept_prod_0_l[sj]==1)[0]])
    z_progress_prod_1_n[sj]=(progress_prod_1_n[sj]-np.mean(progress_prod_1_n[sj,np.where(accept_prod_0[sj]==1)[0]]))/np.std(progress_prod_1_n[sj,np.where(accept_prod_0[sj]==1)[0]])
    z_progress_euc_0_a[sj]=(progress_euc_0_a[sj]-np.mean(progress_euc_0_a[sj,np.where(accept_euc_0[sj]==1)[0]]))/np.std(progress_euc_0_a[sj,np.where(accept_euc_0[sj]==1)[0]])
    z_progress_euc_0_l[sj]=(progress_euc_0_l[sj]-np.mean(progress_euc_0_l[sj,np.where(accept_euc_0_l[sj]==1)[0]]))/np.std(progress_euc_0_l[sj,np.where(accept_euc_0_l[sj]==1)[0]])
    z_progress_euc_0_n[sj]=(progress_euc_0_n[sj]-np.mean(progress_euc_0_n[sj,np.where(accept_euc_0[sj]==1)[0]]))/np.std(progress_euc_0_n[sj,np.where(accept_euc_0[sj]==1)[0]])
    z_progress_euc_1_a[sj]=(progress_euc_1_a[sj]-np.mean(progress_euc_1_a[sj,np.where(accept_euc_0[sj]==1)[0]]))/np.std(progress_euc_1_a[sj,np.where(accept_euc_0[sj]==1)[0]])
    z_progress_euc_1_l[sj]=(progress_euc_1_l[sj]-np.mean(progress_euc_1_l[sj,np.where(accept_euc_0_l[sj]==1)[0]]))/np.std(progress_euc_1_l[sj,np.where(accept_euc_0_l[sj]==1)[0]])
    z_progress_euc_1_n[sj]=(progress_euc_1_n[sj]-np.mean(progress_euc_1_n[sj,np.where(accept_euc_0[sj]==1)[0]]))/np.std(progress_euc_1_n[sj,np.where(accept_euc_0[sj]==1)[0]])
        
#Questionnaires

raw_phq=np.zeros((N,9))
raw_pvss=np.zeros((N,21))
raw_bhs=np.zeros((N,20))

for sj in range(N):
    for i,j in enumerate(datas[sj]['responses'][0]):
        raw_phq[sj,i]=datas[sj]['responses'][0][j]
    for k,m in enumerate(datas[sj]['responses'][1]):
        raw_pvss[sj,k]=datas[sj]['responses'][1][m]+1
        
phq_score = np.sum(raw_phq,axis=1)
pvss_score = np.zeros((N,6))
pvss_domains = ['reward_valuation','reward_expectancy','effort_valuation','reward_anticipation','initial_responsiveness','reward_satiation']

for sj in range(N):
    pvss_score[sj,0]=raw_pvss[sj,3]+raw_pvss[sj,11]+raw_pvss[sj,13]
    pvss_score[sj,1]=raw_pvss[sj,6]+raw_pvss[sj,8]+raw_pvss[sj,12]+raw_pvss[sj,18]
    pvss_score[sj,2]=raw_pvss[sj,1]+raw_pvss[sj,14]+raw_pvss[sj,19]+raw_pvss[sj,20]
    pvss_score[sj,3]=raw_pvss[sj,7]+raw_pvss[sj,10]+raw_pvss[sj,15]
    pvss_score[sj,4]=raw_pvss[sj,0]+raw_pvss[sj,2]+raw_pvss[sj,5]+raw_pvss[sj,16]
    pvss_score[sj,5]=raw_pvss[sj,4]+raw_pvss[sj,9]+raw_pvss[sj,17]

pvss_total = np.sum(pvss_score,axis=1)

bhs_score=np.zeros((N,20))

for sj in range(N):
    if 'responses' not in datas[sj].keys():
        continue
    else:
        for q in range(20):
            if q==0 or q==2 or q==4 or q==5 or q==7 or q==9 or q==12 or q==14 or q==18:
                bhs_score[sj,q]=(raw_bhs[sj,q])
            else:
                bhs_score[sj,q]=(-raw_bhs[sj,q])+1
                
bhs_total=np.sum(bhs_score,axis=1)


# PROCESS DATA FOR MIXED EFFECTS MODELS

# For main analysis - pleasure ~ progress across reward structures

z_pleasure_all = np.column_stack([z_pleasure_add,z_pleasure_prod,z_pleasure_euc])
progress_all = np.column_stack([progress_add_l,progress_prod_l,progress_euc_l])
progress_a_all = np.column_stack([progress_add_a,progress_prod_a,progress_euc_a])
progress_n_all = np.column_stack([progress_add_n,progress_prod_n,progress_euc_n])
state_all = np.column_stack([state_add,state_prod,state_euc])
pleasure_all_mixedModels = np.reshape(z_pleasure_all,[N*126])
progress_all_mixedModels = np.reshape(progress_all,[N*126])
progress_a_all_mixedModels = np.reshape(progress_a_all,[N*126])
progress_n_all_mixedModels = np.reshape(progress_n_all,[N*126])
state_all_mixed = np.reshape(state_all,[N*126])
sj_all_mixedModels = np.zeros(N*126)
for sj in range(N):
    sj_all_mixedModels[sj*126:(sj*126)+126]=sj


combined_data = np.column_stack([pleasure_all_mixedModels,progress_all_mixedModels,progress_a_all_mixedModels,progress_n_all_mixedModels,state_all_mixed,sj_all_mixedModels])
combined_data_df = pd.DataFrame(combined_data,columns=['pleasure','progress_l','progress_a','progress_n','stateV','sj'])
combined_data_df.to_csv('combined_data.csv')

    
# For joint model 

mixed_effects_X_l = np.zeros((N*(3*42),9))

for sj in range(N):
    mixed_effects_X_l[(sj*126):(sj*126)+42,0]=z_progress_add_l[sj]
    mixed_effects_X_l[(sj*126):(sj*126)+42,1]=z_progress_add_l_prod[sj]
    mixed_effects_X_l[(sj*126):(sj*126)+42,2]=z_progress_add_l_euc[sj]
    mixed_effects_X_l[(sj*126)+42:(sj*126)+84,3]=z_progress_prod_l_add[sj]
    mixed_effects_X_l[(sj*126)+42:(sj*126)+84,4]=z_progress_prod_l[sj]
    mixed_effects_X_l[(sj*126)+42:(sj*126)+84,5]=z_progress_prod_l_euc[sj]
    mixed_effects_X_l[(sj*126)+84:(sj*126)+126,6]=z_progress_euc_l_add[sj]
    mixed_effects_X_l[(sj*126)+84:(sj*126)+126,7]=z_progress_euc_l_prod[sj]
    mixed_effects_X_l[(sj*126)+84:(sj*126)+126,8]=z_progress_euc_l[sj]

mixed_effects_X_n = np.zeros((N*(3*42),9))

for sj in range(N):
    mixed_effects_X_n[(sj*126):(sj*126)+42,0]=z_progress_add_n[sj]
    mixed_effects_X_n[(sj*126):(sj*126)+42,1]=z_progress_add_n_prod[sj]
    mixed_effects_X_n[(sj*126):(sj*126)+42,2]=z_progress_add_n_euc[sj]
    mixed_effects_X_n[(sj*126)+42:(sj*126)+84,3]=z_progress_prod_n_add[sj]
    mixed_effects_X_n[(sj*126)+42:(sj*126)+84,4]=z_progress_prod_n[sj]
    mixed_effects_X_n[(sj*126)+42:(sj*126)+84,5]=z_progress_prod_n_euc[sj]
    mixed_effects_X_n[(sj*126)+84:(sj*126)+126,6]=z_progress_euc_n_add[sj]
    mixed_effects_X_n[(sj*126)+84:(sj*126)+126,7]=z_progress_euc_n_prod[sj]
    mixed_effects_X_n[(sj*126)+84:(sj*126)+126,8]=z_progress_euc_n[sj]

mixed_effects_group = np.zeros(N*(3*42))
for sj in range(N):
    mixed_effects_group[(sj*126):(sj*126)+126]=sj+1
    
z_mixed_pleasure = np.zeros(N*(3*42))

for sj in range(N):
    z_mixed_pleasure[(sj*126):(sj*126)+42]=z_pleasure_add[sj]
    z_mixed_pleasure[(sj*126)+42:(sj*126)+84]=z_pleasure_prod[sj]
    z_mixed_pleasure[(sj*126)+84:(sj*126)+126]=z_pleasure_euc[sj]

mixed_data_z = np.column_stack([mixed_effects_X_l,z_mixed_pleasure,mixed_effects_group])
mixed_data_z_df = pd.DataFrame(mixed_data_z,columns=['prog_aa','prog_ap','prog_ae','prog_pa','prog_pp','prog_pe','prog_ea','prog_ep','prog_ee','z_pleasure','sj_ID'])
mixed_data_z_df.to_csv('mixed_data_z_init.csv')

# For pleasure ~ progress in each reward structure independently

z_pleasure_add_mixed = np.reshape(z_pleasure_add,N*42)
z_pleasure_prod_mixed = np.reshape(z_pleasure_prod,N*42)
z_pleasure_euc_mixed = np.reshape(z_pleasure_euc,N*42)

phq_mixed = np.full((N*42),np.nan)
pvss_total_mixed = np.full((N*42),np.nan)
pvss_mixed = np.full((N*42,6),np.nan)

for sj in range(N):
    phq_mixed[sj*42:(sj*42)+42]=phq_score[sj]
    pvss_total_mixed[sj*42:(sj*42)+42]=pvss_total[sj]
    pvss_mixed[sj*42:(sj*42)+42,0]=pvss_score[sj,0]
    pvss_mixed[sj*42:(sj*42)+42,1]=pvss_score[sj,1]
    pvss_mixed[sj*42:(sj*42)+42,2]=pvss_score[sj,2]
    pvss_mixed[sj*42:(sj*42)+42,3]=pvss_score[sj,3]
    pvss_mixed[sj*42:(sj*42)+42,4]=pvss_score[sj,4]
    pvss_mixed[sj*42:(sj*42)+42,5]=pvss_score[sj,5]
    
mixed_effects_separate_groups = np.zeros(N*42)
for sj in range(N):
    mixed_effects_separate_groups[(sj*42):(sj*42)+42]=sj+1
    
mixed_data_separate = np.column_stack([np.reshape(state_add,N*42),np.reshape(state_prod,N*42),np.reshape(state_euc,N*42),np.reshape(progress_add_a,N*42),np.reshape(progress_add_l,N*42),np.reshape(progress_add_n,N*42),np.reshape(progress_prod_a,N*42),np.reshape(progress_prod_l,N*42),np.reshape(progress_prod_n,N*42),np.reshape(progress_euc_a,N*42),np.reshape(progress_euc_l,N*42),np.reshape(progress_euc_n,N*42),z_pleasure_add_mixed,z_pleasure_prod_mixed,z_pleasure_euc_mixed,phq_mixed,pvss_total_mixed,pvss_mixed,mixed_effects_separate_groups])
mixed_data_separate_df = pd.DataFrame(mixed_data_separate,columns=['state_a','state_p','state_e','prog_a_a','prog_a_l','prog_a_n','prog_p_a','prog_p_l','prog_p_n','prog_e_a','prog_e_l','prog_e_n','pleasure_a','pleasure_p','pleasure_e','phq','pvss','pvss1','pvss2','pvss3','pvss4','pvss5','pvss6','sj_ID'])
mixed_data_separate_df.to_csv('mixed_data_separate_init.csv')

# For pleasure ~ progress in single reward structure 

mixed_single_groups = np.zeros(N*19)
for sj in range(N):
    mixed_single_groups[sj*19:(sj*19)+19]=sj

mixed_data_single = np.column_stack([np.reshape(progress_single_a,N*19),np.reshape(progress_single_l,N*19),np.reshape(z_pleasure_single,N*19),mixed_single_groups])
mixed_data_single_df = pd.DataFrame(mixed_data_single,columns=['prog_s_a','prog_s_l','pleasure_s','sj_ID'])
mixed_data_single_df.to_csv('mixed_data_single_init.csv')

# For single-dimension analysis

mixed_add_0_l = np.reshape(progress_add_0_l,N*42)
mixed_prod_0_l = np.reshape(progress_prod_0_l,N*42)
mixed_euc_0_l = np.reshape(progress_euc_0_l,N*42)

include_1D_add_0 = np.zeros((N,42))
include_1D_add_1 = np.zeros((N,42))
include_1D_prod_0 = np.zeros((N,42))
include_1D_prod_1 = np.zeros((N,42))
include_1D_euc_0 = np.zeros((N,42))
include_1D_euc_1 = np.zeros((N,42))
limit = 1
for sj in range(N):
    for s in range(42):
        if state_add_1[sj,s]<limit and accept_add[sj,s]==1:
            include_1D_add_0[sj,s]=1
        if state_add_0[sj,s]<limit and accept_add_0_l[sj,s]==1:
            include_1D_add_1[sj,s]=1
        if state_prod_1[sj,s]<limit and accept_prod[sj,s]==1:
            include_1D_prod_0[sj,s]=1
        if state_prod_0[sj,s]<limit and accept_prod_0_l[sj,s]==1:
            include_1D_prod_1[sj,s]=1
        if state_euc_1[sj,s]<limit and accept_euc[sj,s]==1:
            include_1D_euc_0[sj,s]=1
        if state_euc_0[sj,s]<limit and accept_euc_0_l[sj,s]==1:
            include_1D_euc_1[sj,s]=1
            
include_1D_add_0_mixed = np.reshape(include_1D_add_0,N*42)
include_1D_prod_0_mixed = np.reshape(include_1D_add_0,N*42)
include_1D_euc_0_mixed = np.reshape(include_1D_add_0,N*42)
            
mixed_1dim_add = np.column_stack([mixed_add_0_l[np.where(include_1D_add_0_mixed==1)[0]],z_pleasure_add_mixed[np.where(include_1D_add_0_mixed==1)[0]],phq_mixed[np.where(include_1D_add_0_mixed==1)[0]],pvss_total_mixed[np.where(include_1D_add_0_mixed==1)[0]],pvss_mixed[np.where(include_1D_add_0_mixed==1)[0],0],pvss_mixed[np.where(include_1D_add_0_mixed==1)[0],1],pvss_mixed[np.where(include_1D_add_0_mixed==1)[0],2],pvss_mixed[np.where(include_1D_add_0_mixed==1)[0],3],pvss_mixed[np.where(include_1D_add_0_mixed==1)[0],4],pvss_mixed[np.where(include_1D_add_0_mixed==1)[0],5],mixed_effects_separate_groups[np.where(include_1D_add_0_mixed==1)[0]]])
mixed_1dim_prod = np.column_stack([mixed_prod_0_l[np.where(include_1D_prod_0_mixed==1)[0]],z_pleasure_prod_mixed[np.where(include_1D_prod_0_mixed==1)[0]],phq_mixed[np.where(include_1D_prod_0_mixed==1)[0]],pvss_total_mixed[np.where(include_1D_prod_0_mixed==1)[0]],pvss_mixed[np.where(include_1D_prod_0_mixed==1)[0],0],pvss_mixed[np.where(include_1D_prod_0_mixed==1)[0],1],pvss_mixed[np.where(include_1D_prod_0_mixed==1)[0],2],pvss_mixed[np.where(include_1D_prod_0_mixed==1)[0],3],pvss_mixed[np.where(include_1D_prod_0_mixed==1)[0],4],pvss_mixed[np.where(include_1D_prod_0_mixed==1)[0],5],mixed_effects_separate_groups[np.where(include_1D_prod_0_mixed==1)[0]]])
mixed_1dim_euc = np.column_stack([mixed_euc_0_l[np.where(include_1D_euc_0_mixed==1)[0]],z_pleasure_euc_mixed[np.where(include_1D_euc_0_mixed==1)[0]],phq_mixed[np.where(include_1D_euc_0_mixed==1)[0]],pvss_total_mixed[np.where(include_1D_euc_0_mixed==1)[0]],pvss_mixed[np.where(include_1D_euc_0_mixed==1)[0],0],pvss_mixed[np.where(include_1D_euc_0_mixed==1)[0],1],pvss_mixed[np.where(include_1D_euc_0_mixed==1)[0],2],pvss_mixed[np.where(include_1D_euc_0_mixed==1)[0],3],pvss_mixed[np.where(include_1D_euc_0_mixed==1)[0],4],pvss_mixed[np.where(include_1D_euc_0_mixed==1)[0],5],mixed_effects_separate_groups[np.where(include_1D_euc_0_mixed==1)[0]]])

mixed_1dim_add_df = pd.DataFrame(mixed_1dim_add,columns=['1dim_prog','pleasure','phq','pvss','pvss1','pvss2','pvss3','pvss4','pvss5','pvss6','sj_ID'])
mixed_1dim_prod_df = pd.DataFrame(mixed_1dim_prod,columns=['1dim_prog','pleasure','phq','pvss','pvss1','pvss2','pvss3','pvss4','pvss5','pvss6','sj_ID'])
mixed_1dim_euc_df = pd.DataFrame(mixed_1dim_euc,columns=['1dim_prog','pleasure','phq','pvss','pvss1','pvss2','pvss3','pvss4','pvss5','pvss6','sj_ID'])

mixed_1dim_add_df.to_csv('mixed_1dim_add_init.csv')
mixed_1dim_prod_df.to_csv('mixed_1dim_prod_init.csv')
mixed_1dim_euc_df.to_csv('mixed_1dim_euc_init.csv')
