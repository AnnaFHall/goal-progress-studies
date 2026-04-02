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

// db.collection(collname).doc(uid).collection('setup').doc('variables').set({
//         collname: 		collname,
//         writefrequency: writefrequency,
//         MaxErrorTol: 	MaxErrorTol,
//     });

// db.collection(collname).doc(uid).collection('taskdata').doc('data').set({ trialnumber: 0, });
// db.collection(collname).doc(uid).collection('taskdata').doc('datadump').set({ trialnumber: 0, });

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
        writefrequency: writefrequency,
        //MaxErrorTol: 	MaxErrorTol,
    });
        db.collection(collname).doc(uid).collection('taskdata').doc('data').set({ trialnumber: 0, });
        db.collection(collname).doc(uid).collection('taskdata').doc('datadump').set({ trialnumber: 0, }); 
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
    var tr = jsPsych.data.get().last(1).values()[0].trialnumber;
    if (saveanyway ==true | ((tr+1) % writefrequency == 0 )) {
        console.log([tr,'saving data']);
        db.collection(collname).doc(uid).collection('taskdata').doc('data').update({
            rt: jsPsych.data.get().select('rt').values,
            trialnumber: jsPsych.data.get().select('trialnumber').values,
            time_elapsed: jsPsych.data.get().select('time_elapsed').values,
            question_type: jsPsych.data.get().select('question_type').values,
            questionnaire: jsPsych.data.get().select('response').values.slice(0,3),
            goal_ratings: jsPsych.data.get().select('response').values.slice(4,38),
            responses: jsPsych.data.get().select('response').values,
            goals: jsPsych.data.get().select('response').values.slice(3,4),
            goalevents: jsPsych.data.get().select('response').values.slice(38,),
        });
    }; 
};

var saveTaskDataDump = function(){
    console.log(['saving data dump']);
    var task_data = jsPsych.data.get().json(); // save all the data every x trials...
    db.collection(collname).doc(uid).collection('taskdata').doc('datadump').update({
        taskdata: task_data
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
        total_time_jspsych: jsPsych.totalTime(),
        end_time_db: new Date().toLocaleTimeString(),
        completed: 0,
        terminatedEarly: 1
    })
};