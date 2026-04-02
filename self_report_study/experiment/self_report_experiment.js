var jsPsych = initJsPsych();

var collname = 'version_1';
var writefrequency = 2;

var num_goals = 3;
var debugging = false;

// go into full screen 
var full_screen = { 
	type: jsPsychFullscreen,
	fullscreen_mode: true
};

//INSTRUCTIONS
var outline_instructions = {
	type: jsPsychInstructions,
	pages: ["<h1>Welcome</h1></br></br>" +
	"<p> Thank you for taking part in this experiment. </br>" +
	"This a scientific study examining the processes underlying our thoughts and feelings and our personal goals.</br></br>"+
	"We will ask you some questions. It is very important for the scientific quality of the study that you respond to these as accurately as possible.</br>"+
    "Many of the questions have been designed to be subjective and open to interpretation.</br>"+ 
    "We are interested in your perception of your individual goals.</p>"],
	show_clickable_nav: true, 
	key_forward: 'j',
	button_label_next: 'press j to go forward',
    on_start: function(){
		document.querySelector('body').style.backgroundColor = '#c8c8c8';
		saveStartData()},
}

var qus_instructions = {
	type: jsPsychInstructions,
	pages: ["<p> We first would like you to answer a few questionnaires. </br>" +
	"It is very important for the scientific quality of the study that you respond to these as accurately as possible.</br>"+
    "Each questionnaire is different so please read the instructions carefully before proceeding with your responses.</p>"],
	show_clickable_nav: true, 
	key_forward: 'j',
	button_label_next: 'press j to go forward',
}

var goal_description = {
	type: jsPsychInstructions,
	pages: ["<h1>Goals</h1></br></br>" +
    "<p> Thank you for completing all questionnaires. We are now going to move on to the next part of the study which asks about your goals.</br></br>" +
	"In this study, when we talk about a goal we are referring to an objective or target which you currently hold and would like to achieve.</br>" +
    "These goals are often aligned with the core values or ideals we have in life.</br>"+
	"You may have small daily or weekly goals, as well as larger goals - you may have been working on these for a long time already or have just developed them as goals for the future.</br>" + 
    "<b>It is these latter, large goals that we are interested in and would like you to think about for this study.</b></p>"],
	show_clickable_nav: true, 
	key_forward: 'j',
	button_label_next: 'press j to go forward',
}

var goal_priority = {
	type: jsPsychInstructions,
	pages: ["<p> Now we are going to ask you some questions about each goal separately.</br>" +
    "For each question, we want you to think about only the goal in question - try not to consider or compare with other goals when answering.</br>"+
	"We want you to answer the questions <b>as if the goal in question was your CURRENT AND ONLY PRIORITY</b>.</p>"],
	show_clickable_nav: true, 
	key_forward: 'j',
	button_label_next: 'press j to go forward',
    on_start: function(){
		document.querySelector('body').style.backgroundColor = '#c8c8c8';
		saveTaskData(true)}
}

var goals_events = {
	type: jsPsychInstructions,
	pages: ["<h1>Almost there...</h1></br></br>" +
    "<p> We want to know a little bit more about the actions/events you described earlier.</br>" +
    "Please read each question carefully.</br>" +
    "Again, we want you to think about only the goal in question - try not to consider or compare with other goals when answering.</br>"+
	"We want you to answer the questions <b>as if the goal in question was your CURRENT AND ONLY PRIORITY</b>.</p>"],
	show_clickable_nav: true, 
	key_forward: 'j',
	button_label_next: 'press j to go forward',
    on_start: function(){
		document.querySelector('body').style.backgroundColor = '#c8c8c8';
		saveTaskData(true)}
}

var end_screen = {
	type: jsPsychHtmlButtonResponse,
	timing_post_trial: 0,
	choices: ['End Task'],
	is_html: true,
	stimulus: 'You have finished the questions. <br>Thank you for your contribution to science. <br><br><b> PLEASE CLICK END TASK TO SUBMIT THE TASK TO PROLIFIC </b>.<br></br></br>',
	on_start: function(){
		saveEndData();
		document.querySelector('body').style.backgroundColor = '#c8c8c8';
	},
	on_finish: function(){
		window.location = 'https://app.prolific.co/submissions/complete?cc=C1N97WB8';
	}, 
}; 

//QUESTIONNAIRES
var likert_scale_anh = [
    "Very false for me",
    "Moderately false for me",
    "Slightly false for me",
    "Slightly true for me",
    "Moderately true for me",
    "Very true for me"
];
var likert_scale_ap = [
    "Not at all true",
    "Slightly true",
    "Somewhat true",
    "Very true"
];
var likert_scale_phq = [
    "Not at all",
    "Several days",
    "More than half the days",
    "Nearly every day"
];
var likert_scale_hope = [
    "True",
    "False"
];
var likert_scale_sds = [
    "A little of the time",
    "Some of the time",
    "Good part of the time",
    "Most of the time"
];

var questionnaire_anh = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 1</h1>" +
    "<p>Please read each statement carefully and decide how true that statement is for you in general.</p>" +
    "<p>Please respond to all items.</p>" +
    "<p>In the rare case where you have never had the experience described, think about the most similar experience you've had and make your response.</p>"
], 
    questions: [
      {prompt: "When something exciting is coming up in my life, I really look forward to it", labels: likert_scale_anh, required: true},
      {prompt: "The sound of crackling wood in the fireplace is very relaxing", labels: likert_scale_anh, required: true},
      {prompt: "When I think about eating my favourite food, I can almost taste how good it is", labels: likert_scale_anh, required: true},
      {prompt: "I love the sound of rain on the windows when I'm lying on my warm bed", labels: likert_scale_anh, required: true},
      {prompt: "The smell of freshly cut grass is enjoyable to me", labels: likert_scale_anh, required: true},
      {prompt: "I enjoy taking a deep breath of fresh air when I walk outside", labels: likert_scale_anh, required: true},
      {prompt: "I don't look forward to things like eating out at restaurants", labels: likert_scale_anh, required: true},
      {prompt: "A hot cup of coffee or tea on a cold morning is very satisfying to me", labels: likert_scale_anh, required: true},
      {prompt: "I love it when people play with my hair", labels: likert_scale_anh, required: true},
      {prompt: "I really enjoy the feeling of a good yawn", labels: likert_scale_anh, required: true},
      {prompt: "When I'm on the way to an amusement park, I can hardly wait to ride the roller coaster", labels: likert_scale_anh, required: true},
      {prompt: "I get so excited the night before a major holiday I can hardly sleep", labels: likert_scale_anh, required: true},
      {prompt: "I appreciate the beauty of a fresh snowfall", labels: likert_scale_anh, required: true},
      {prompt: "When I think of something tasty, like a chocolate chip cookie, I have to have one", labels: likert_scale_anh, required: true},
      {prompt: "Looking forward to a pleasurable experience is in itself pleasurable", labels: likert_scale_anh, required: true},
      {prompt: "I look forward to a lot of things in my life", labels: likert_scale_anh, required: true},
      {prompt: "When ordering something off the menu, I imagine how good it will taste", labels: likert_scale_anh, required: true},
      {prompt: "When I hear about a new movie starring my favourite actor, I can't wait to see it", labels: likert_scale_anh, required: true}
    ],
    data: {question_type:'questionnaire'},
    scale_width: 1000
};

var questionnaire_apathy = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 2</h1>" +
    "<p>For each statement, select the answer that best describes your thoughts, feelings, and activity in the past 4 weeks.</p>" +
    "<p>Please respond to all items.</p>"
], 
    questions: [
      {prompt: "I am interested in things", labels: likert_scale_ap, required: true},
      {prompt: "I get things done during the day", labels: likert_scale_ap, required: true},
      {prompt: "Getting things started on my own is important to me", labels: likert_scale_ap, required: true},
      {prompt: "I am interested in having new experiences", labels: likert_scale_ap, required: true},
      {prompt: "I am interested in learning new things", labels: likert_scale_ap, required: true},
      {prompt: "I put little effort into anything", labels: likert_scale_ap, required: true},
      {prompt: "I approach life with intensity", labels: likert_scale_ap, required: true},
      {prompt: "Seeing a job through to the end is important to me", labels: likert_scale_ap, required: true},
      {prompt: "I spend time doing things that interest me", labels: likert_scale_ap, required: true},
      {prompt: "Someone has to tell me what to do each day", labels: likert_scale_ap, required: true},
      {prompt: "I am less concerned about my problems than I should be", labels: likert_scale_ap, required: true},
      {prompt: "I have friends", labels: likert_scale_ap, required: true},
      {prompt: "Getting together with friends is important to me", labels: likert_scale_ap, required: true},
      {prompt: "When something good happens, I get excited", labels: likert_scale_ap, required: true},
      {prompt: "I have an accurate understanding of my problems", labels: likert_scale_ap, required: true},
      {prompt: "Getting things done during the day is important to me", labels: likert_scale_ap, required: true},
      {prompt: "I have initiative", labels: likert_scale_ap, required: true},
      {prompt: "I have motivation", labels: likert_scale_ap, required: true}
    ],
      data: {question_type:'questionnaire'},
      scale_width: 1000
};

var questionnaire_phq = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 3</h1>" +
    "<p>Over the last two weeks, how often have you been bothered by any of the following problems?</p>" +
    "<p>Please respond to all items.</p>"
], 
    questions: [
      {prompt: "Little interest or pleasure in doing things", labels: likert_scale_phq, required: true},
      {prompt: "Feeling down, depressed, or hopeless", labels: likert_scale_phq, required: true},
      {prompt: "Trouble falling or staying asleep, or sleeping too much", labels: likert_scale_phq, required: true},
      {prompt: "Feeling tired or having little energy", labels: likert_scale_phq, required: true},
      {prompt: "Poor appetite or overeating", labels: likert_scale_phq, required: true},
      {prompt: "Feeling bad about yourself - or that you are a failure or have let yourself or your family down", labels: likert_scale_phq, required: true},
      {prompt: "Trouble concentrating on things, such as reading the newspaper of watching television", labels: likert_scale_phq, required: true},
      {prompt: "Moving or speaking so slowly that other people have noticed, or the opposite - being so fidgety or restless that you have been moving around a lot more than usual", labels: likert_scale_phq, required: true},
      {prompt: "Thoughts that you would be better off dead, or of hurting yourself in some way", labels: likert_scale_phq, required: true},
    ],
    data: {question_type:'questionnaire'},
    scale_width: 1000
};
var questionnaire_hopelessness = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 4</h1>" +
    "<p>Please answer each question bu selecting TRUE or FALSE based on how you've been feeling for the past week prior to answering this assessment.</p>" +
    "<p>Please respond to all items.</p>"
], 
    questions: [
      {prompt: "I look forward to the future with hope and enthusiasm", labels: likert_scale_hope, required: true},
      {prompt: "I might as well give up because I can't make things better for myself", labels: likert_scale_hope, required: true},
      {prompt: "When things are going badly, I am helped by knowing they can't stay that way forever", labels: likert_scale_hope, required: true},
      {prompt: "I can't imagine what my life would be like in 10 years", labels: likert_scale_hope, required: true},
      {prompt: "I have enough time to accomplish the things I most want to", labels: likert_scale_hope, required: true},
      {prompt: "In the future, I expect to succeed in what concerns me most", labels: likert_scale_hope, required: true},
      {prompt: "My future seems dark to me", labels: likert_scale_hope, required: true},
      {prompt: "I expect to get more good things in life than the average person", labels: likert_scale_hope, required: true},
      {prompt: "I just don't get the breaks, and there's no reason to believe I will in the future", labels: likert_scale_hope, required: true},
      {prompt: "My past experiences have prepared me well for the future", labels: likert_scale_hope, required: true},
      {prompt: "All I can see ahed of me is unpleasantness rather than pleasantness", labels: likert_scale_hope, required: true},
      {prompt: "I don't expect to get what I really want", labels: likert_scale_hope, required: true},
      {prompt: "When I look ahead to the future, I expect I will be happier than I am now", labels: likert_scale_hope, required: true},
      {prompt: "Things just don't work out the way I want them to", labels: likert_scale_hope, required: true},
      {prompt: "I have great faith in the future", labels: likert_scale_hope, required: true},
      {prompt: "I never get what I want so it's foolish to want anything", labels: likert_scale_hope, required: true},
      {prompt: "It is very unlikely that I will get any real satisfaction in the future", labels: likert_scale_hope, required: true},
      {prompt: "The future seems vague and uncertain to me", labels: likert_scale_hope, required: true},
      {prompt: "I can look forward to more good times than bad times", labels: likert_scale_hope, required: true},
      {prompt: "There's no use in really trying to get something I want because I probably won't get it", labels: likert_scale_hope, required: true}
    ],
    data: {question_type:'questionnaire'},
    scale_width: 1000
};

var questionnaire_sds = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 3</h1>" +
    "<p>Please read each statement and decide how much of the time the statement describes how you have been feeling during the past several days.</p>" +
    "<p>Please respond to all items.</p>"
], 
    questions: [
      {prompt: "I feel down-hearted and blue", labels: likert_scale_sds, required: true},
      {prompt: "Morning is when I feel the best", labels: likert_scale_sds, required: true},
      {prompt: "I have crying spells or feel like it", labels: likert_scale_sds, required: true},
      {prompt: "I have trouble sleeping at night", labels: likert_scale_sds, required: true},
      {prompt: "I eat as much as I used to", labels: likert_scale_sds, required: true},
      {prompt: "I still enjoy sex", labels: likert_scale_sds, required: true},
      {prompt: "I notice that I am losing weight", labels: likert_scale_sds, required: true},
      {prompt: "I have trouble with constipation", labels: likert_scale_sds, required: true},
      {prompt: "My heart beats faster than usual", labels: likert_scale_sds, required: true},
      {prompt: "I get tired for no reason", labels: likert_scale_sds, required: true},
      {prompt: "My mind is as clear as it used to be", labels: likert_scale_sds, required: true},
      {prompt: "I find it easy to do the things I used to", labels: likert_scale_sds, required: true},
      {prompt: "I am restless and can't keep still", labels: likert_scale_sds, required: true},
      {prompt: "I feel hopeful about the future", labels: likert_scale_sds, required: true},
      {prompt: "I am more irritable than usual", labels: likert_scale_sds, required: true},
      {prompt: "I find it easy to make decisions", labels: likert_scale_sds, required: true},
      {prompt: "I feel that I am useful and needed", labels: likert_scale_sds, required: true},
      {prompt: "My life is pretty full", labels: likert_scale_sds, required: true},
      {prompt: "I feel that others would be better off if I were dead", labels: likert_scale_sds, required: true},
      {prompt: "I still enjoy the things I used to", labels: likert_scale_sds, required: true}
    ],
    data: {question_type:'questionnaire'},
    scale_width: 1000
};

// CONSENT
function check_consent() {
    if (
        document.getElementById('consent_checkbox1').checked &&
        document.getElementById('consent_checkbox2').checked &&
        document.getElementById('consent_checkbox3').checked &&
        document.getElementById('consent_checkbox4').checked &&
        document.getElementById('consent_checkbox5').checked &&
        document.getElementById('consent_checkbox6').checked &&
        document.getElementById('consent_checkbox7').checked
    ) {
        saveConsent('Yes');
        return true;
    } else {
        // if (confirm('You have not consented. Click OK to confirm and go back to Prolific.')) {
        if (confirm('Unfortunately, you will be unable to participate in this research study. Thank you for your time.')) {
            saveConsent('No');
            window.location.href = completion_url;
            return false;
        }
    }
};

var consent_trial = {
    type: jsPsychExternalHtml,
    force_refresh: true,
    execute_script: true,
    url: "consent.html",
    cont_btn: "start",
    check_fn: check_consent,
}

//QUESTIONS
goals = []

var goal_1 = {
    type: jsPsychSurveyText,
    preamble: "Think about the large goals you currently hold.",
    questions: [{prompt:"What is currently your most important goal?", required:true,name:'G1'}],
    data: {question_type:'goal_1'},
    on_finish: function(data){goals.push(data.response['G1'])}    
}

tl = []
events = []
tr=0
var importance = {
    type:jsPsychHtmlSliderResponse,
    stimulus: function(){var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>How important is this goal to you?</p>'},
    require_movement: true,
    labels: ["It is not at all important","It is the most important thing in my life"],
    slider_width: 1000,
    data: {trialnumber:tr, question_type:'goal_importance'}
}

var achievement = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>How achieveable does full this goal feel to you?</p>'},
    require_movement: true,
    labels: ["It feels impossible to achieve","It feels certainly achieveable"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'achievement'}
}
tl.push(achievement)

var duration = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[0];return '<p><b>Goal: '+g+'</b></br>How long have you had this goal for?</p>'},
    require_movement: true,
    labels: ["It is brand new","I've had it for an extremely long time"],
    slider_width: 1000,
    data: {trialnumber:tr, question_type:'goal_duration'}
}
tl.push(duration)

var progress = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>How much progress have you already made towards achieving this goal from when you first developed it?</p>'},
    require_movement: true,
    labels: ["No progress at all","A huge deal of progress"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'goal_progress'}
}
tl.push(progress)

var reward_motivation = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>How motivated are you to achieve this goal?</p>'},
    require_movement: true,
    labels: ["Not at all motivated","Extremely motivated"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'reward_motivation'}
}
tl.push(reward_motivation)

var reward_reward = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>How rewarding will it be when you achieve this goal?</p>'},
    require_movement: true,
    labels: ["Not at all rewarding","Extremely rewarding"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'reward_reward'}
}
tl.push(reward_reward)

var reward_positive = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>How much of a positive impact will achieving this goal have on broader life?</p>'},
    require_movement: true,
    labels: ["No positive impact at all","Extreme positive impact"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'reward_impact'}
}
tl.push(reward_positive)

var distance_subj = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>How distant does full achievement of this goal feel to you?</p>'},
    require_movement: true,
    labels: ["It feels extremely close","It feels extremely far away"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'distance_subj'}
}
tl.push(distance_subj)

var distance_obj = {
    type: jsPsychHtmlButtonResponse,
    stimulus: function() {var g = goals[tr];return '<p><b>Goal: '+g+'</b></br>What is the shortest time frame within which you expect to achieve this goal?</p>'},
    choices: ["Within several days","Within several weeks","Within several months", "Within a year", "Within several years", "Longer than several years"],
    data: {trialnumber:tr,question_type:'distance_obj'}
}
tl.push(distance_obj)

var event_1 = {
    type: jsPsychSurveyText,
    preamble: ["Whilst we may wish for miracles to help us achieve our goals, there are also often many realistic things that we could do to help us to progress towards our goal."],
    questions: [{prompt:"What ONE realistic action do you plan to take to progress further with this goal?", required:true,name:'E'+String(tr)}],
    data: {trialnumber:tr,question_type:'event_1'},
    on_finish: function(data){events.push(data.response['E'+String(tr)])}
    }
tl.push(event_1)

var event_progress = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];var e = events[tr];return "<p><b>Goal: "+g+"</b></br>To what extent would <b>"+e+"</b> progress you towards the goal?</p>"},
    require_movement: true,
    labels: ["No progress at all","Progress to full goal achievement"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'event_progress'}
}
tl.push(event_progress)

var event_likely = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];var e = events[tr];return "<p><b>Goal: "+g+"</b></br>How  <b>"+e+"</b> progress you towards the goal?</p>"},
    require_movement: true,
    labels: ["No progress at all","Progress to full goal achievement"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'event_progress'}
}
tl.push(event_progress)

var event_distance = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];var e = events[tr];return "<p><b>Goal: "+g+"</b></br>How distant would full achievement of this goal feel after <b>"+e+"</b> had occurred?</p>"},
    require_movement: true,
    labels: ["It would feel extremely close","It would feel extremely far away"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'event_distance'}
}
tl.push(event_distance)

var event_pleasure = {
    type: jsPsychHtmlSliderResponse,
    stimulus: function() {var g = goals[tr];var e = events[tr];return "<p><b>Goal: "+g+"</b></br>How much pleasure would you feel from <b>"+e+"</b> occurring?</p>"},
    require_movement: true,
    labels: ["No pleasure","Extremely pleasurable"],
    slider_width: 1000,
    data: {trialnumber:tr,question_type:'event_pleasure'}
}
tl.push(event_pleasure)

var instruction_reminder = {
    type: jsPsychInstructions,
    pages: ["<p>REMEMBER:</br> We want you to think about only the goal in question - try not to consider or compare with other goals when answering.</br>"+
    "We want you to answer the questions <b>as if the goal in question was your CURRENT AND ONLY PRIORITY</b>.</p>"],
    show_clickable_nav: true, 
    key_forward: 'j',
    button_label_next: 'press j to go forward',
}
if (tr<2){tl.push(instruction_reminder)}


eventtl = []

for (let i=0;i<num_goals;i++){
    for (let j=0;j<num_goals;j++){
        if (i===j){continue}
        else {
            directionresponse = []
            var event_direction = {
                type: jsPsychHtmlButtonResponse,
                stimulus: function() {var g = goals[i];var e = events[j];return "<p><b>Goal: "+g+"</b></br>Would <b>"+e+"</b> positively or negatively impact progress towards this goal?</p>"},
                choices: ["Negatively impact", "Positively impact"],
                data: {question_type:'event_direction'},
            }
            eventtl.push(event_direction)

            function negprogress() {var g = goals[i];var e = events[j]; return "<p><b>Goal: "+g+"</b></br>To what extent would <b>"+e+"</b> progress you away from this goal?</p>"}

            var event_progress = {
                type: jsPsychHtmlSliderResponse,
                stimulus: function() {var g = goals[i];var e = events[j]; return "<p><b>Goal: "+g+"</b></br>To what extent would <b>"+e+"</b> progress you towards this goal?</p>"},
                require_movement: true,
                labels: ["No progress", "Progress to full goal achievement"],
                slider_width: 1000,
                data: {question_type:'event_progress'},
                on_start: function(event_progress){
                    if (jsPsych.data.get().last().values()[0].response == 0){
                        event_progress.stimulus= negprogress();
                        event_progress.min=-100;
                        event_progress.max=0;
                        event_progress.slider_start=-50;
                        event_progress.labels=["Extremely further away","No change"]}}
            }
            eventtl.push(event_progress)
        
            var event_distance = {
                type: jsPsychHtmlSliderResponse,
                stimulus: function() {var g = goals[i];var e = events[j];return "<p><b>Goal: "+g+"</b></br>How distant would full achievement of this goal feel after <b>"+e+"</b> had occurred?</p>"},
                require_movement: true,
                labels: ["It would feel extremely close","It would feel extremely far away"],
                slider_width: 1000,
                data: {question_type:'event_distance'}
            }
            eventtl.push(event_distance)
        
            var event_pleasure = {
                type: jsPsychHtmlSliderResponse,
                stimulus: function() {var g = goals[i];var e = events[j];return "<p><b>Goal: "+g+"</b></br>How much pleasure would you feel from <b>"+e+"</b> occurring?</p>"},
                require_movement: true,
                labels: ["No pleasure","Extremely pleasureable"],
                slider_width: 1000,
                data: {question_type:'event_pleasure'}
            }
            eventtl.push(event_pleasure)
        }
    }
}

//eventtl = jsPsych.randomization.shuffle(eventtl)
var timeline = []

timeline.push(consent_trial);
timeline.push(full_screen)
timeline.push(outline_instructions,qus_instructions)
timeline.push(questionnaire_anh,questionnaire_apathy,questionnaire_sds) //questionnaire_phq,questionnaire_hopelessness)
timeline.push(goal_description)
timeline.push(goal_names, goal_priority)
timeline = timeline.concat(tl)
timeline.push(goals_events)
timeline = timeline.concat(eventtl)
timeline.push(end_screen)

jsPsych.run(timeline)
