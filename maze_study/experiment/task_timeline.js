// Create the timeline
var timeline = [];

timeline.push(consent_trial)
timeline.push(preload)

timeline.push(outline_instructions)
timeline.push(questionnaire_phq,questionnaire_pvss,questionnaire_hopelessness)
timeline.push(charity_evidence);
timeline.push(charity_sort)

timeline.push(practice_instructions)
timeline.push(loop_node_allLearn)
timeline.push(loop_node_allLevels)

timeline.push(final_instructions)
timeline = timeline.concat(charitytl)
timeline.push(end_screen)

// Run the experiment
jsPsych.run(timeline)