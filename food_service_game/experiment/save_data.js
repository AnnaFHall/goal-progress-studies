// FUNCTIONS TO SAVE DATA 
//

// Enable persistence 
firebase.firestore().enablePersistence()
.catch(function(err) {
    if (err.code == 'failed-precondition') {
         // Multiple tabs open, persistence can only be enabled
         // in one tab at a a time.
    } else if (err.code == 'unimplemented') {
         // The current browser does not support all of the
         // features required to enable persistence
    }
});

var db = firebase.firestore();

// function to save consent 
var saveConsent = function(){
    db.collection(collname).doc(uid).set({
        uid_firebase: uid, // firebase ID 
        subjectID_prolific: subjectID,  // prolific ID 
        studyID_prolific: studyID,  // prolific ID 
        consent_obtained: 'yes', 
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    });db.collection(collname).doc(uid).collection('setup').doc('variables').set({
        collname: 		collname,
        //writefrequency: writefrequency,
        //MaxErrorTol: 	MaxErrorTol,
    });
        db.collection(collname).doc(uid).collection('taskdata').doc('data').set({ trialnum: 0, });
        db.collection(collname).doc(uid).collection('taskdata').doc('datadump').set({ trialnum: 0, }); 
};

// function to save initial data 
var saveStartData = function(){
    var starttime = jsPsych.getStartTime(); // record new date and start time
    db.collection(collname).doc(uid).update({
        start_time_jspsych: starttime, 
        completed: 0
    }); 
};

// var saveSetup = function (timeline) {
//     db.collection(collname).doc(uid).collection('setup').doc('timeline').set({
//         timeline:JSON.stringify(timeline), 
//     });
//     db.collection(collname).doc(uid).collection('setup').doc('variables').set({
//         collname: 		collname,
//         writefrequency: writefrequency,
//         MaxErrorTol: 	MaxErrorTol,
//     });
    // this is just to initialize the taskdata collection and the data and
    // datadump documents 
    // db.collection(collname).doc(uid).collection('taskdata').doc('data').set({ trialnumber: 0, });
    // db.collection(collname).doc(uid).collection('taskdata').doc('datadump').set({ trialnumber: 0, });
//};

// function to save the task data
// save only every writefrequency trials 
// needs an index of trial number passed to it 
var saveTaskData = function (saveanyway) {
    var Ntrials = jsPsych.data.get().last(1).values()[0].trial_index;
    if (saveanyway ==true) {
        console.log([Ntrials,'saving data']);
        db.collection(collname).doc(uid).collection('taskdata').doc('data').update({
            rt: jsPsych.data.get().select('rt').values,
            trial_type: jsPsych.data.get().select('trial_type').values,
            time_elapsed: jsPsych.data.get().select('time_elapsed').values,
            responses: jsPsych.data.get().select('response').values,
            trial_index: jsPsych.data.get().select('trial_index').values,
            trial: jsPsych.data.get().select('trialType').values,
            optimal_choice: jsPsych.data.get().select('optimal').values,
            choice_state: jsPsych.data.get().select('remaining').values,
            choice_response: jsPsych.data.get().select('choice').values,
            choice_reaction: jsPsych.data.get().select('reaction').values,
            choice_reward: jsPsych.data.get().select('reward').values,
            choice_forced: jsPsych.data.get().select('forced').values,
            pleasure_rating: jsPsych.data.get().select('rating').values,
            pleasure_reaction: jsPsych.data.get().select('rating_reaction').values,
            pleasure_period: jsPsych.data.get().select('rating_period').values,
            pleasure_reward: jsPsych.data.get().select('rating_reward').values,
            pleasure_state: jsPsych.data.get().select('rating_state').values,
            feedback_reward: jsPsych.data.get().select('feedback_value').values,
        });
    }; 
};

var saveTaskDataDump = function(){
    console.log(['saving data dump']);
    var task_data = jsPsych.data.get().json(); // save all the data every x trials...
    db.collection(collname).doc(uid).collection('taskdata').doc('datadump').update({
        taskdata: task_data,
    })
};


// function to save final data 
var saveEndData = function(){
    saveTaskDataDump();
    saveTaskData(true);
    db.collection(collname).doc(uid).update({
        total_time_jspsych: jsPsych.getTotalTime(),
        end_time_db: new Date().toLocaleTimeString(),
        completed: 1,
        terminatedEarly: 0
    });
};

// function to save incomplete data 
var saveIncompleteData = function(){
    saveTaskDataDump();
    saveTaskData(true);
    db.collection(collname).doc(uid).update({
        total_time_jspsych: jsPsych.getTotalTime(),
        end_time_db: new Date().toLocaleTimeString(),
        completed: 0,
        terminatedEarly: 1
    })
};