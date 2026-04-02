var jsPsych = initJsPsych();

var collname = 'version_3'

var preload = {
    type: jsPsychPreload,
    images: ['assets/pizza.png','assets/burger.png','assets/black_pizza.png','assets/black_burger.png','assets/pizza_silhouette.png','assets/burger_silhouette.png','assets/man_sad.png','assets/man_happy.png','assets/woman_sad.png','assets/woman_happy.png','assets/woman_vhappy.png','assets/child_sad.png','assets/child_happy.png','assets/child_vhappy.png','assets/boy_sad.png','assets/boy_vhappy.png']
}

function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min) ) + min;
  }

function indexOfHighest(a) {
    var highest = 0;
    for (var i = 1; i < a.length; i++) {
        if (a[i] > a[highest])
            {highest = i};
        }
    return highest;
}

var reward_add=[[ 0,  1,  2,  3,  4,  5,  6,  7,  8,  9, 10, 11, 12],
  [ 1,  2,  3,  4,  5,  6,  7,  8,  9, 10, 11, 12, 13],
  [ 2,  3,  4,  5,  6,  7,  8,  9, 10, 11, 12, 13, 14],
  [ 3,  4,  5,  6,  7,  8,  9, 10, 11, 12, 13, 14, 15],
  [ 4,  5,  6,  7,  8,  9, 10, 11, 12, 13, 14, 15, 16],
  [ 5,  6,  7,  8,  9, 10, 11, 12, 13, 14, 15, 16, 17],
  [ 6,  7,  8,  9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
  [ 7,  8,  9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
  [ 8,  9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
  [ 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
  [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
  [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23],
  [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]]

var reward_mult = [[  0,   0,   0,   0,   0,   0,   0,   0,   0,   0,   0, 0,   0],
 [  0,   1,   2,   3,   4,   5,   6,   7,   8,   9,  10, 11,  12],
 [  0,   2,   4,   6,   8,  10,  12,  14,  16,  18,  20,22,  24],
 [  0,   3,   6,   9,  12,  15,  18,  21,  24,  27,  30,  33,  36],
 [  0,   4,   8,  12,  16,  20,  24,  28,  32,  36,  40,  44,  48],
 [  0,   5,  10,  15,  20,  25,  30,  35,  40,  45,  50, 55,  60],
 [  0,   6,  12,  18,  24,  30,  36,  42,  48,  54,  60, 66,  72],
 [  0,   7,  14,  21,  28,  35,  42,  49,  56,  63,  70, 77,  84],
 [  0,   8,  16,  24,  32,  40,  48,  56,  64,  72,  80,  88,  96],
 [  0,   9,  18,  27,  36,  45,  54,  63,  72,  81,  90,  99, 108],
 [  0,  10,  20,  30,  40,  50,  60,  70,  80,  90, 100, 110, 120],
 [  0,  11,  22,  33,  44,  55,  66,  77,  88,  99, 110, 121, 132],
 [  0,  12,  24,  36,  48,  60,  72,  84,  96, 108, 120, 132, 144]]

var reward_distance = [[ 0,  1,  2,  3,  4,5,  6,  7,  8, 9, 10, 11, 12],
  [ 1,  1.41421356,  2.23606798,  3.16227766,  4.12310563, 5.09901951,  6.08276253,  7.07106781,  8.06225775,  9.05538514, 10.04987562, 11.04536102, 12.04159458],
  [ 2,  2.23606798,  2.82842712,  3.60555128,  4.47213595, 5.38516481,  6.32455532,  7.28010989,  8.24621125,  9.21954446,10.19803903, 11.18033989, 12.16552506],
  [ 3,  3.16227766,  3.60555128,  4.24264069,  5,  5.83095189,  6.70820393,  7.61577311,  8.54400375,  9.48683298, 10.44030651, 11.40175425, 12.36931688],
  [ 4,  4.12310563,  4.47213595,  5,  5.65685425, 6.40312424,  7.21110255,  8.06225775,  8.94427191,  9.8488578 , 10.77032961, 11.70469991, 12.64911064],
  [ 5,  5.09901951,  5.38516481,  5.83095189,  6.40312424, 7.07106781,  7.81024968,  8.60232527,  9.43398113, 10.29563014, 11.18033989, 12.08304597, 13],
  [ 6,  6.08276253,  6.32455532,  6.70820393,  7.21110255, 7.81024968,  8.48528137,  9.21954446, 10, 10.81665383, 11.66190379, 12.52996409, 13.41640786],
  [ 7,  7.07106781,  7.28010989,  7.61577311,  8.06225775,  8.60232527,  9.21954446,  9.89949494, 10.63014581, 11.40175425, 12.20655562, 13.03840481, 13.89244399],
  [ 8,  8.06225775,  8.24621125,  8.54400375,  8.94427191, 9.43398113, 10, 10.63014581, 11.3137085 , 12.04159458, 12.80624847, 13.60147051, 14.4222051 ],
  [ 9,  9.05538514,  9.21954446,  9.48683298,  9.8488578 , 10.29563014, 10.81665383, 11.40175425, 12.04159458, 12.72792206, 13.45362405, 14.2126704 , 15],
  [10, 10.04987562, 10.19803903, 10.44030651, 10.77032961, 11.18033989, 11.66190379, 12.20655562, 12.80624847, 13.45362405, 14.14213562, 14.86606875, 15.62049935],
  [11, 11.04536102, 11.18033989, 11.40175425, 11.70469991, 12.08304597, 12.52996409, 13.03840481, 13.60147051, 14.2126704 , 14.86606875, 15.55634919, 16.2788206 ],
  [12, 12.04159458, 12.16552506, 12.36931688, 12.64911064, 13, 13.41640786, 13.89244399, 14.4222051 , 15,15.62049935, 16.2788206 , 16.97056275]]


var customer = 0
var practice = 1
var dual=0 
var guided = 0

var trial_count = 0
var food_selection = []
var reward = [9,9,9,9,9,9,9,9,9,9,9, 2,1,0, 1,1,1,2,0,0,0,2,2,2, 1,1,0,0,1,1,2,2,1,1, 0,2,2,0,0, 2,2,0,0,1,1,0,0,1,2,2]
var num_foods = [8,8]
var num_foods_single = [8]

// var countdown
// var countdown_stop
// var time_start
//
                                                         1, 1, 1,  2, 0, 0,0, 2, 2, 2, 1, 1, 0,  0, 1,1, 2, 2, 1,  1, 0, 2,2, 0, 0,  2, 2, 0, 0, 1, 1, 0, 0,  1,2,2]
var num_customers = [7,6,7,5,4,8,6,4,8,5, 12, 14,10,11, 15,11,13, 14,15,15,9,13,15,13,14,13,10, 14,13,9,13,10,10, 15,13,15,9,13,15, 11,15,11,12,15,12,14,13, 14, 14,12]
var no_forced = [0,0,0,0,0,0,0,0,0,0,      0,  0, 0, 1,  0, 0, 0,  0, 0, 1,0, 1, 0, 0, 0, 1, 0,  0, 0,0, 0, 0, 0,  1, 1, 0,0, 0, 0,  0, 1, 0, 0, 0, 0, 0, 0,  0,  0, 0]

var num_ratings = 0
var count_since_rating = 0
var ratings = [
    4,3,
    3,3,
    2,5,
    3,2,
    4,
    5,3,
    2,4,
    2,2,
    6,2,
    3,2,

    2,7,3,3,
    4,2,5,
    6,2,3,2,
    5,6,3,
    4,4,2,5,
    5,5,4,
    4,3,2,
    6,2,5,
    2,7,3,3,
    6,2,3,2,
    3,4,3,2,2,
    6,2,5,
    2,6,2,
    3,4,3,2,2,
    3,4,6,
    4,3,2,
    3,4,6,
    2,6,2,
    2,6,2,
    5,5,4,
    6,2,5,
    4,4,2,5,
    4,3,2,
    6,2,3,2,
    2,7,3,3,
    4,2,5,
    5,5,4,
    4,2,5,
    6,2,4,
    4,4,2,5,
    6,2,4,
    5,6,3,
    3,4,6,
    5,6,3,
    3,4,3,2,2,
    6,2,4,
]


var time_remaining
var forced_trials = [25,3,4,9,10,25,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,
    0,1,2,3,4,5,6,7,8,9,10,
    0,1,2,3,4,5,6,7,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,
    25,
    0,1,2,3,4,5,6,
    25,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,
    0,1,2,3,4,5,6,7,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,
    25,
    0,1,2,3,4,5,6,7,8,9,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,
    0,1,2,3,4,5,6,7,8,9,10,11,12,
    0,1,2,3,4,5,6,
    0,1,2,3,4,5,6,7,8,9,10,11,12,
    0,1,2,3,4,5,6,7,8,9,
    0,1,2,3,4,5,6,7,8,9,
    25,
    25,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,
    0,1,2,3,4,5,6,
    0,1,2,3,4,5,6,7,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,
    0,1,2,3,4,5,6,7,8,9,10,
    25,
    0,1,2,3,4,5,6,7,8,9,10,
    0,1,2,3,4,5,6,7,8,9,10,11,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,
    0,1,2,3,4,5,6,7,8,9,10,11,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,
    0,1,2,3,4,5,6,7,8,9,10,11,12,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,
    0,1,2,3,4,5,6,7,8,9,10,11,12,13,
    0,1,2,3,4,5,6,7,8,9,10,11,
]
var num_forced = 0
var food_unavailable = [2,0,0,1,1,2,
    1,1,1,1,0,0,0,0,0,1,1,1,0,0,0,
    1,1,1,0,0,1,1,1,1,0,0,
    1,1,1,1,1,1,1,1,
    1,1,1,1,1,1,0,0,0,0,0,0,0,1,
    1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,
    25,
    0,0,1,1,1,1,0,
    25,
    1,1,1,1,0,0,0,0,0,1,1,1,0,0,0,
    1,1,1,1,1,1,1,1,
    1,1,1,1,1,1,1,1,0,0,0,0,0,0,
    25,
    0,1,1,1,1,1,1,0,0,0,
    1,1,1,1,1,1,1,1,0,0,0,0,0,0,
    0,1,1,1,1,1,1,1,0,0,0,0,0,
    0,0,1,1,1,1,0,
    0,1,1,1,1,1,1,1,0,0,0,0,0,
    0,1,1,1,1,1,1,0,0,0,
    0,1,1,1,1,1,1,0,0,0,
    25,
    25,
    1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,
    0,0,1,1,1,1,0,
    1,1,1,1,1,1,1,1,
    1,1,1,1,0,0,0,0,0,1,1,1,0,0,0,
    1,1,1,0,0,1,1,1,1,0,0,
    25,
    1,1,1,0,0,1,1,1,1,0,0,
    1,1,1,1,1,0,0,0,0,0,0,1,
    1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,
    1,1,1,1,1,0,0,0,0,0,0,1,
    1,1,1,1,1,1,0,0,0,0,0,0,0,1,
    0,1,1,1,1,1,1,1,0,0,0,0,0,
    1,1,1,1,1,1,0,0,0,0,0,0,0,1,
    1,1,1,1,1,1,1,1,0,0,0,0,0,0,
    1,1,1,1,1,0,0,0,0,0,0,1,
]
var customer_structure = ['teenage boy','children','adults']
var customer_images = ['boy_happy.png','child_happy.png','woman_happy.png']
var customers = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]
var food_buttons = ['pizza','burger']
var food_indices = ['assets/pizza.png','assets/burger.png']

var non_response = 0
var choice_timeout = 0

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
    data: {trialType:'consent'},
    on_start: function(){
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='100%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='0%'
    },
}

var qu_instructions = {
    type: jsPsychInstructions,
    pages: ['<h2>Welcome!</h2></br>'+
    '<p>Thank you for taking part in this study.</br>'+
    "We will first ask you some questions. It is very important for the scientific quality of the study that you respond to these as accurately as possible.</br>"+
	"You will then be presented with further instructions before the actual experiment begins. </p>",
    "<p>If you become upset at any point when answering these questions, or are concerned about your mental health for any other reason, we recommend the below resources for further information.</br>"+
    "You may also wish to discuss any concerns with your family doctor.</br></br>"+
    "http://mind.org.uk/</br>" +
    "http://samaritans.org/</br>"+
    "NHS Choices mental health page: https://www.nhs.uk/mental-health/</br></br>"+ 
    "If at any point during completion of the study you have thoughts of harming yourself, please go immediately to your nearest emergency department, or call 999." 
    ],
    show_clickable_nav:true,
    on_start: function(){
        saveStartData()
    }
}

var first_instructions = {
    type: jsPsychInstructions,
    pages: ['<p>In this study, you are a busy server in an Italian restaurant.</br>'+
    '<b>Your task is to make the customers as happy as possible before your shift ends by feeding them all.</b></br>'+
    "This will earn you the greatest amount of 'tips' at the end of the task!</p>",
    '<p>Each shift, you will see your customers sat at the table.</br>'+
    'You will see the silhouette of a pizza appear in front of a customer, and the number remaining on top.</br>'+
    'Simply click on the pizza to serve it to the customer and watch them become happy.</p></br>',
    '<p>You must respond as quickly as possible throughout the task</br>'+
    '<b>If you do not make a response within a few seconds, the study will be terminated and you will be asked to return your submission</b></p>',
    '<p>Can you make your customers as happy as possible before the time runs out?</br></br>'+
    '<b>[The task will begin on the next screen]</b></p>'
    ],
    show_clickable_nav:true,
    data: {trialType:'instructions'},
    on_finish: function(){
        customer_image = 'man'
        document.querySelector(".jspsych-display-element")
        .insertAdjacentHTML("afterbegin",'<div id="service" style="width:900px; height:640px; position:absolute; margin-left:150px;margin-top:20px"><div id="table-top" style="width:80%;height:12%;margin-left:20%;display:flex;justify-content:top"><img class="customer" id="customer-0" src="assets/man_sad.png" style="width:7%;display:inline-block;"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-1" src="assets/man_sad.png" style="width:7%;display:inline-block"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-2" src="assets/man_sad.png" style="width:7%;display:inline-block"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-3" src="assets/man_sad.png" style="width:7%;display:inline-block"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-4" src="assets/man_sad.png" style="width:7%;display:inline-block"></div>'+
        '<div id="table-left" style="width:6%;height:60%;position:absolute;margin-top:'+window.innerHeight*0.09+'px"><img class="customer" id="customer-5" src="assets/man_sad.png" style="height:22%;display:inline-block"><div class="space" style="width:100%;height:5%;display:inline-block"></div><img class="customer" id="customer-6" src="assets/man_sad.png" style="height:22%;display:inline-block"><div class="space" style="width:100%;height:5%;display:inline-block"></div><img class="customer" id="customer-7" src="assets/man_sad.png" style="height:22%;display:inline-block"></div>'+
        '<div style="width:80%;height:70%;position:absolute;margin-left:6%"><svg id="table_container" style="width:100%; height:100%;position:absolute"><rect id="table" width="98%" height="100%" x="1%" y="0" fill="white" stroke="SteelBlue" stroke-width="30%""></rect><circle cx="50%" cy="50%" r="65px" id="countdown" style="fill:#ff9999; stroke-width:15; stroke:#8b0000; stroke-linecap:round; stroke-dasharray:420; stroke-dashoffset:0;"></circle><div id="guided" style="width:70%;height:30%;margin-top:12%;margin-left:15%;position:absolute;text-align: center;"><span id="guided_instructions"></span></div></svg>'+
        '<div id="food-top" style="width:90%;height:10%;margin-left:16%;position:absolute"><div id="food-0" style="width:16.5%;height:100%;display:inline-block;vertical-align:top"></div><div id="food-1" style="width:16.5%;height:100%;display:inline-block;vertical-align:top"></div><div id="food-2" style="width:16.5%;height:100%;display:inline-block;vertical-align:top"></div><div id="food-3" style="width:16.5%;height:100%;display:inline-block;vertical-align:top"></div><div id="food-4" style="width:16.5%;height:100%;display:inline-block;vertical-align:top"></div></div>'+
        '<div id="food-left" style="height:85%;width:15%;margin-top:'+window.innerHeight*0.075+'px;position:absolute"><div id="food-5" style="width:100%;height:33.33%;display:inline-block;vertical-align:center"></div><div id="food-6" style="width:100%;height:33.33%;display:inline-block;vertical-align:center"></div><div id="food-7" style="width:100%;height:33.33%;display:inline-block;vertical-align:center"></div></div>'+
        '<div id="food-right" style="height:85%;width:15%;margin-top:'+window.innerHeight*0.075+'px;margin-left:87%;position:absolute"><div id="food-8" style="width:100%;height:33.33%;display:inline-block;vertical-align:center"></div><div id="food-9" style="width:100%;height:33.33%;display:inline-block;vertical-align:center"></div><div id="food-10" style="width:100%;height:33.33%;display:inline-block;vertical-align:center"></div></div>'+
        '<div id="food-bottom" style="width:90%;height:10%;margin-left:16%;position:absolute;bottom: 5%;"><div id="food-11" style="width:16.5%;height:100%;display:inline-block"></div><div id="food-12" style="width:16.5%;height:100%;display:inline-block"></div><div id="food-13" style="width:16.5%;height:100%;display:inline-block"></div><div id="food-14" style="width:16.5%;height:100%;display:inline-block"></div><div id="food-15" style="width:16.5%;height:100%;display:inline-block"></div></div></div>'+
        '<div id="table-right" style="width:6%; height:60%;margin-left:86%;margin-top:'+window.innerHeight*0.09+'px"><img class="customer" id="customer-8" src="assets/man_sad.png" style="height:22%;display:inline-block"><div class="space" style="width:100%;height:5%;display:inline-block"></div><img class="customer" id="customer-9" src="assets/man_sad.png" style="height:22%;display:inline-block"><div class="space" style="width:100%;height:5%;display:inline-block"></div><img class="customer" id="customer-10" src="assets/man_sad.png" style="height:22%;display:inline-block"></div>'+
        '<div id="table-bottom" style="width:80%; height:12%;margin-left:20%;display:flex;justify-content:top;margin-top:1%"><img class="customer" id="customer-11" src="assets/man_sad.png" style="width:7%;display:inline-block;"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-12" src="assets/man_sad.png" style="width:7%;display:inline-block"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-13" src="assets/man_sad.png" style="width:7%;display:inline-block"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-14" src="assets/man_sad.png" style="width:7%;display:inline-block"><div class="space" style="width:8%;display:inline-block"></div><img class="customer" id="customer-15" src="assets/man_sad.png" style="width:7%;display:inline-block"></div></div>')
        // countdown = window.setInterval(function(){document.getElementById('countdown').style.strokeDashoffset=(parseInt(document.getElementById('countdown').style.strokeDashoffset)+6).toString()},100)
        // countdown_stop = window.setTimeout(function(){
        //     clearInterval(countdown);jsPsych.finishTrial()},7000)
        // time_start = new Date().getTime()
        saveTaskData(true)
    },
}

var instructions = {
    type: jsPsychInstructions,
    pages: ['<h2>Well done!</h2></br>'+
    '<p>The restaurant has now been taken over by a new owner and has also started serving burgers.</br>'+
    '<b>Your task is still to make the customers as happy as possible before your shift ends by feeding as many as possible.</b></br>'+
    "Remember, this will earn you the greatest amount of 'tips' at the end of the task!</p>",
    '<p>You will now see pizza and burger silhouettes appear in front of a customer, and the number of each remaining on top.</br>'+
    'Click on either the pizza or burger to serve it to the customer.</br></br>'+
    'Sometimes, the kitchen becomes overloaded.</br>'+
    'When this occurs, they only make one dish at a time and the other becomes unavailable.</br></br>'+
    'Can you manage the service and make your customers as happy as possible before the time runs out?</br></br>'+
    '<b>[A practice will begin on the next screen]</b></p>'
    ],
    on_start: function(){
        dual = 1
        num_forced+=1
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='100%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='0%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='15%'
    },
    show_clickable_nav:true,
    on_finish: function(){
        customer_image = 'man'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='0%'
    },
    data: {trialType:'instructions'}
}
var main_task_1 = {
    type:jsPsychInstructions,
    pages: ["<p>Practice over, now to begin a week of work.</br>"+
    "As you have just done, you will need to feed as many customers as possible before the time is up.</br>"+
    "<b>However</b>, each day, you will now have a different group of customers with different eating habits:</br>"+
    "<ul>The children like to copy each other and eat the same as their friends, so you need to try to serve them all of one food and then all of the other.</br>The adult women like to share everything equally, so you need to try and have an even number of each food on the table at all times.</br>The teenage boys are happy with whatever they are given, so you can serve them however you want!</ul></br>"+
    "You will make your customers happiest by feeding as many as possible whilst meeting their specific needs as closely as possible.</p>",
],
    show_clickable_nav:true,
    on_start: function(){
        practice = 0
        customer = 0
        trial_count+=1
        food_selection = []
        document.getElementById("service").style.width='0'
        document.getElementById("service").style.height='0'
        document.getElementById("service").style.marginLeft='0'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='100%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='0%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='15%'
    },
    data: {trialType:'instructions'}
}


var main_task_2 = {
    type:jsPsychInstructions,
    pages: ["This means that:</br></br>You will always earn more by feeding as many of the group as possible</br></br>"+
    '<img src="assets/child_sad.png" height="80px"></img><img src="assets/child_happy.png" height="80px"></img><img src="assets/child_vhappy.png" height="80px"></img></br><b>When feeding the children, you will earn the most by selecting the same item consecutively.</br></br>'+
    '<img src="assets/woman_sad.png" height="80px"></img><img src="assets/woman_happy.png" height="80px"></img><img src="assets/woman_vhappy.png" height="80px"></img></br>When feeding the women, you will earn the most by alternating your choice each time.</br></br>'+
    '<img src="assets/boy_sad.png" height="80px"></img><img src="assets/boy_happy.png" height="80px"></img><img src="assets/boy_vhappy.png" height="80px"></img></br>When feeding the teenage boys, you will earn the most just by feeding them.</b></br></br>',
],
    show_clickable_nav:true,
    on_start: function(){
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='5%'
    },
    data: {trialType:'instructions'}
}

var main_task_3 = {
    type:jsPsychInstructions,
    pages: ["<p>Now As before, your task is to make the customers as happy as possible before your shift ends.</br></br>"+
    "Simply click on the pizza or burger to serve it to the customer.</br>"+
    "You will see the customer become happy when you put food on their plate, but even more happy when you feed them in line with their preferences.</p>",
    "<p>For the first few games, the pizza or burger will appear green to signal the best choice to maximise the group's happiness.</br>"+
    "Follow this guidance to learn the best approach to making the most tips!</p>"
],
    show_clickable_nav:true,
    on_start: function(){
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='15%'
    },
    data: {trialType:'instructions'}
}


var main_task_customers = {
    type:jsPsychInstructions,
    pages: ["",
],
    show_clickable_nav:true,
    on_start: function(main_task_customers){
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='15%'
        //clearTimeout(countdown_stop)
        if (reward[trial_count]==2){
            main_task_customers.pages = [
                "<p>Today you have a group of <b>children</b> visiting the restaurant.</br></br>"+
                "Remember, the children like to copy each other and have the same as their friends.</br></br>"+
                "<b>This means that you will make them happiest by serving the same food again and again.</br>"+
                "Try and serve all of one food before moving on to the next food.</b></br></br>"+
                "[The task will begin on the next page]</p>"
            ]
        }
        if (reward[trial_count]==1){
            main_task_customers.pages = [
                "<p>Today you have a group of <b>adult women</b> visiting the restaurant.</br></br>"+
                "Remember, they like to try both dishes equally.</br></br>"+
                "<b>This means you will make them happiest by always alternately serving each dish.</br>"+
                "Try and keep an even number of each dish on the table at all times.</b></br></br>"+
                "[The task will begin on the next page]</p>"
            ]
        };
        if (reward[trial_count]==0){
            main_task_customers.pages = [
                "<p>Today you have a group of <b>teenage boys</b> visiting the restaurant.</br></br>"+
                "Remember, they are very easygoing and are happy to eat whichever dish they are given.</br></br>"+
                "<b>This means you will make them happiest simply by serving as many dishes as possible.</b></br></br>"+
                "[The task will begin on the next page]</p>"
            ]
        };
    },
    on_finish: function(){
        customer = 0
        num_foods = [8,8]
        choice_timeout=0
        food_selection = []
        document.getElementById('countdown').style.strokeDashoffset=0
        if (reward[trial_count]==0){
            customer_image = 'boy'
            for (let i=0;i<5;i++){
                document.getElementsByClassName('customer')[i].style.width='7%'
                if (i<4){
                    document.getElementsByClassName('space')[i].style.width='8%'
                }
            }
            for (let i=11;i<16;i++){
                document.getElementsByClassName('customer')[i].style.width='7%'
                if (i<15){
                    document.getElementsByClassName('space')[i-3].style.width='8%'
                }
            }
        }else if(reward[trial_count]==1){
            customer_image = 'woman'
            for (let i=0;i<5;i++){
                document.getElementsByClassName('customer')[i].style.width='8.5%'
                if (i<4){
                    document.getElementsByClassName('space')[i].style.width='6.5%'
                }
            }
            for (let i=11;i<16;i++){
                document.getElementsByClassName('customer')[i].style.width='8.5%'
                if (i<15){
                    document.getElementsByClassName('space')[i-3].style.width='6.5%'
                }
            }
        }else{
            customer_image = 'child'
            for (let i=0;i<5;i++){
                document.getElementsByClassName('customer')[i].style.width='8.5%'
                if (i<4){
                    document.getElementsByClassName('space')[i].style.width='6.5%'
                }
            }
            for (let i=11;i<16;i++){
                document.getElementsByClassName('customer')[i].style.width='8.5%'
                if (i<15){
                    document.getElementsByClassName('space')[i-3].style.width='6.5%'
                }
            }
        }
        for (let i=0;i<16;i++){
            document.querySelectorAll(".customer")[i].src='assets/'+customer_image+'_sad.png'
            if (document.querySelectorAll(".food")[i]!=undefined){
                document.querySelectorAll(".food")[i].src=''
            }
        }
        // countdown = window.setInterval(function(){document.getElementById('countdown').style.strokeDashoffset=(parseInt(document.getElementById('countdown').style.strokeDashoffset)+4.3).toString()},100)
        // countdown_stop = window.setTimeout(function(){
        //     clearInterval(countdown);jsPsych.finishTrial()},10000)
        // time_start = new Date().getTime()
        // time_remaining=10000
    },
    data: {trialType:'instructions'}
}

var optimal

var choice_trial = {
    type: jsPsychHtmlButtonResponseVertical,
    stimulus: '',
    prompt: ['12','11'],
    choices: ['assets/black_pizza.png','assets/black_burger.png'],
    data: {trialType:'choice'},
    trial_duration: 5000,
    on_start: function(choice_trial){
        if (customer==0){
            customers=shuffle(customers)
        }
        if (dual==0){
            choice_trial.choices = ["assets/black_pizza.png"]
            choice_trial.prompt = num_foods_single
            document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='74px'
            customers = customers.slice(0,8)
            if (customer==0){
                for (let i=0;i<16;i++){
                    if (customers.includes(i)==false){
                        document.querySelectorAll(".customer")[i].style.opacity=0
                    }
                }
            }
        }else{
            choice_trial.prompt=num_foods
            document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='60px'
        }
        document.getElementById("service").style.width='900px'
        document.getElementById("service").style.height='640px'
        document.getElementById("service").style.marginLeft='150px'
        document.getElementById("service").style.marginTop='20px'
        document.getElementById('table-left').style.marginTop=window.innerHeight*0.09+'px'
        document.getElementById('table-right').style.marginTop=window.innerHeight*0.09+'px'
        document.getElementById('food-left').style.marginTop=window.innerHeight*0.09+'px'
        document.getElementById('food-right').style.marginTop=window.innerHeight*0.09+'px'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.position='absolute'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.height='74px'
        if (customers[customer]<5){
            document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft=315+(107*customers[customer])+'px'
            document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='95px'
        }
        else if (customers[customer]>4 && customers[customer]<8){
            document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='210px'
            if (dual==1){
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop=150+(120*(customers[customer]-5))+'px'
            }else{
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop=175+(120*(customers[customer]-5))+'px'
            }
        }
        else if (customers[customer]>7 && customers[customer]<11){
            document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='835px'
            if (dual==1){
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop=150+(120*(customers[customer]-8))+'px'
            }else{
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop=175+(120*(customers[customer]-8))+'px'
            }
        }
        else{
            document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft=315+(107*(customers[customer]-11))+'px'
            if (dual==1){
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='450px'
            }else{
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='480px'
            }
        }
        if (guided==1){
            choices_sum = food_selection.reduce((accumulator, currentValue) => accumulator + currentValue,0)
            if (parseInt(choices_sum)>parseInt(food_selection.length)/2){
                mode=1
                non_mode=0
            }else{mode=0;non_mode=1}
            if (reward[trial_count]==1){
                if (parseInt(choices_sum)!=parseInt(food_selection.length)/2){
                    if (customer>0){
                        if (non_mode==0){
                            choice_trial.choices = ['assets/pizza_silhouette.png','assets/black_burger.png']
                            optimal = 0
                        }else{
                            choice_trial.choices = ['assets/black_pizza.png','assets/burger_silhouette.png']
                            optimal = 1
                        }
                    }
                }
            }else if (reward[trial_count]==2){
                if (num_foods[0]==0){
                    choice_trial.choices = ['assets/black_pizza.png','assets/burger_silhouette.png']
                    optimal = 1
                }
                else if (num_foods[1]==0){
                    choice_trial.choices = ['assets/pizza_silhouette.png','assets/black_burger.png']
                    optimal = 0
                }else{
                    if (customer>0){
                        if (mode==0){
                            choice_trial.choices = ['assets/pizza_silhouette.png','assets/black_burger.png']
                            optimal = 0
                        }else{
                            choice_trial.choices = ['assets/black_pizza.png','assets/burger_silhouette.png']
                            optimal = 1
                        }
                    }
                }
            }
        }
        //document.getElementById("jspsych-content").style.background='#b6cee2'
    },
    on_load: function(){
        var timer_change = ((420-parseInt(document.getElementById('countdown').style.strokeDashoffset))/(num_customers[trial_count]-customer))/10
        countdown = window.setInterval(function(){
            if (parseInt(document.getElementById('countdown').style.strokeDashoffset)<420){
                document.getElementById('countdown').style.strokeDashoffset=(parseInt(document.getElementById('countdown').style.strokeDashoffset)+timer_change).toString()
            }
        },100)
        if (guided==1){
            if (reward[trial_count]==0){
                document.getElementById('guided_instructions').textContent = 'REMEMBER: As you are serving a group of teenage boys, you can serve the food however you want.' 
            }
            if (reward[trial_count]==1){
                document.getElementById('guided_instructions').textContent = 'REMEMBER: As you are serving a group of women, you want to keep alternating your choice of pizza and burger.'
            }else if (reward[trial_count]==2){
                document.getElementById('guided_instructions').textContent = 'REMEMBER: As you are serving a group of children, you want to serve all of one food and then all of the other.'
            }
        }else{document.getElementById('guided_instructions').textContent = ''}
    },
    margin_horizontal: '0%',
    button_html: '<img src=%choice% style="width:100%"></img>',
    on_finish: function(data){
        if (jsPsych.data.get().last().values()[0].response==null){
            choice_timeout+=1
            if (choice_timeout>2){
                saveIncompleteData()
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='100%'
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='0%'
                document.getElementById("service").style.width='0'
                document.getElementById("service").style.height='0'
                document.getElementById("service").style.marginLeft='0'
                jsPsych.endExperiment('Unfortunately the number of timeouts permitted has been exceeded. The experiment is not valid and has to be terminated.</br><b>Please return your submission.</b>')
            }
        }
        clearInterval(countdown)
        food_selection.push(jsPsych.data.get().last().values()[0].response)
        if (jsPsych.data.get().last().values()[0].response==0){
            // if (practice==1){
            //     document.querySelector('#food-'+customers[customer]).insertAdjacentHTML('afterbegin','<img class="food" src="assets/pizza.png" style="width:100%">')
            // }else{
                if (document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0]==undefined){
                    document.querySelector('#food-'+customers[customer]).insertAdjacentHTML('afterbegin','<img class="food" src="assets/pizza.png" style="width:70%">')
                }else{document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0].src="assets/pizza.png"}
            //}
        }else if (jsPsych.data.get().last().values()[0].response==1){
            // if (practice==1){
            //     document.querySelector('#food-'+customers[customer]).insertAdjacentHTML('afterbegin','<img class="food" src="assets/burger.png" style="width:80%">')
            // }else{
                if (document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0]==undefined){
                    document.querySelector('#food-'+customers[customer]).insertAdjacentHTML('afterbegin','<img class="food" src="assets/burger.png" style="width:55%">')
                }else{document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0].src="assets/burger.png"}
            //}
        }else {
            if (dual==0){
                if (document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0]==undefined){
                    document.querySelector('#food-'+customers[customer]).insertAdjacentHTML('afterbegin','<img class="food" src="assets/pizza.png" style="width:70%">')
                }else{document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0].src="assets/pizza.png"}
            }else{
                var most = indexOfHighest(num_foods)
                if (document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0]==undefined){
                    document.querySelector('#food-'+customers[customer]).insertAdjacentHTML('afterbegin','<img class="food" src="assets/'+food_buttons[most]+'.png" style="width:55%">')
                }else{document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0].src="assets/"+food_buttons[most]+".png"}
            }
        }
        if (practice==0){
            if (reward[trial_count]==0){
                document.getElementById('customer-'+customers[customer]).src='assets/boy_vhappy.png'
                document.getElementById('customer-'+customers[customer]).style.boxShadow='0px 0px 30px 10px gold'
            }
            if (reward[trial_count]==1){
                if (customer==0){
                    document.getElementById('customer-'+customers[customer]).src='assets/woman_happy.png'
                    document.getElementById('customer-'+customers[customer]).style.boxShadow='0px 0px 30px 10px gold'
                }else{
                    choices_sum = food_selection.reduce((accumulator, currentValue) => accumulator + currentValue,0)
                    if (parseInt(choices_sum)==parseInt(food_selection.length)/2){
                        for (let i=0;i<food_selection.length;i++){
                            let prev_emotion = document.getElementById('customer-'+customers[i]).src
                            document.getElementById('customer-'+customers[i]).src='assets/woman_vhappy.png'
                            if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                            }
                        }
                    }
                    else if(!food_selection.includes(0)||!food_selection.includes(1)){
                        for (let i=0;i<food_selection.length;i++){
                            let prev_emotion = document.getElementById('customer-'+customers[i]).src
                            document.getElementById('customer-'+customers[i]).src='assets/woman_happy.png'
                            if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                            }
                        }
                    }
                    else {
                        if (parseInt(choices_sum)>parseInt(food_selection.length)/2){
                            mode=1
                        }else{mode=0}
                        unequal = Math.abs(parseInt(choices_sum)-parseInt(food_selection.length)/2)
                        equal = (parseInt(food_selection.length)/2)-unequal
                        count_mode=0
                        count_other=0
                        for (let i=0;i<food_selection.length;i++){
                            if (food_selection[i]==mode){
                                if (count_mode<equal){
                                    let prev_emotion = document.getElementById('customer-'+customers[i]).src
                                    document.getElementById('customer-'+customers[i]).src='assets/woman_vhappy.png'
                                    if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                        document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                                    }
                                }else{
                                    let prev_emotion = document.getElementById('customer-'+customers[i]).src
                                    document.getElementById('customer-'+customers[i]).src='assets/woman_happy.png'
                                    if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                        document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                                    }
                                }
                                count_mode+=1
                            }else{
                                let prev_emotion = document.getElementById('customer-'+customers[i]).src
                                document.getElementById('customer-'+customers[i]).src='assets/woman_vhappy.png'
                                if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                    document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                                }
                                count_other+=1
                            }
                        }
                    }
                }
            }   
            if (reward[trial_count]==2){
                if (customer==0){
                    document.getElementById('customer-'+customers[customer]).src='assets/child_happy.png'
                    document.getElementById('customer-'+customers[customer]).style.boxShadow='0px 0px 30px 10px gold'
                }else{
                    choices_sum = food_selection.reduce((accumulator, currentValue) => accumulator + currentValue,0)
                    if (customer>=8 && (num_foods[0]==0||num_foods[1]==0)){
                        for (let i=0;i<food_selection.length;i++){
                            let prev_emotion = document.getElementById('customer-'+customers[i]).src
                            document.getElementById('customer-'+customers[i]).src='assets/child_vhappy.png'
                            if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                            }
                        }
                    }
                    else if (parseInt(choices_sum)==parseInt(food_selection.length)/2){
                        for (let i=0;i<food_selection.length;i++){
                            let prev_emotion = document.getElementById('customer-'+customers[i]).src
                            document.getElementById('customer-'+customers[i]).src='assets/child_happy.png'
                            if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                            }
                        }
                    }
                    else if(!food_selection.includes(0)||!food_selection.includes(1)){
                        for (let i=0;i<food_selection.length;i++){
                            let prev_emotion = document.getElementById('customer-'+customers[i]).src
                            document.getElementById('customer-'+customers[i]).src='assets/child_vhappy.png'
                            if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                            }
                        }
                    }
                    else {
                        if (parseInt(choices_sum)>parseInt(food_selection.length)/2){
                            mode=1
                        }else{mode=0}
                        for (let i=0;i<food_selection.length;i++){
                            if (food_selection[i]==mode){
                                let prev_emotion = document.getElementById('customer-'+customers[i]).src
                                document.getElementById('customer-'+customers[i]).src='assets/child_vhappy.png'
                                if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                    document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                                }
                            }else{
                                let prev_emotion = document.getElementById('customer-'+customers[i]).src
                                document.getElementById('customer-'+customers[i]).src='assets/child_happy.png'
                                if (prev_emotion!=document.getElementById('customer-'+customers[i]).src){
                                    document.getElementById('customer-'+customers[i]).style.boxShadow='0px 0px 30px 10px gold'
                                }
                            }
                        }
                    }
                }
            }
            if (guided==0){count_since_rating+=1}
        }else{
            document.getElementById('customer-'+customers[customer]).src='assets/man_happy.png'
            document.getElementById('customer-'+customers[customer]).style.boxShadow='0px 0px 30px 10px gold'
        }
        if (dual==1){
            if (jsPsych.data.get().last().values()[0].response==null){
                num_foods[food_indices.indexOf(document.querySelector('#food-'+customers[customer]).getElementsByClassName('food')[0].src)]-=1
            }else{
                num_foods[jsPsych.data.get().last().values()[0].response]-=1
            }
            data.remaining = num_foods.toString()
            if (practice==1){
                data.trialType = 'choice_practice'
            }
            if (guided==1){
                data.trialType = 'choice_guided'
            }
        }else{
            count_since_rating+=1
            num_foods_single[0]-=1
            data.remaining = num_foods_single.toString()
            data.trialType = 'choice_single'
        }
        data.choice = jsPsych.data.get().last().values()[0].response
        data.reaction = jsPsych.data.get().last().values()[0].rt
        data.reward = reward[trial_count]
        data.optimal = optimal
        if (customer==forced_trials[num_forced-1]){
            data.forced = 1
        }else{
            data.forced=0
        }
    }
}

var post_choice_emotion = {
    type: jsPsychHtmlKeyboardResponse,
    choices: 'NO_KEYS',
    trial_duration: 1000,
    stimulus:'',
    on_finish: function(){
        for (i=0;i<16;i++){
            document.getElementById('customer-'+i).style.boxShadow='none'
        }
    },
    data: {trialType:'post_choice'}
}

var pleasure_rating = {
    type: jsPsychHtmlSliderResponseVertical,
    stimulus: 'How much pleasure did you experience from the previous period of play?',
    labels: ['0</br>No pleasure at all','1','2','3','4','5','6','7','8','9', '10</br>A great deal of pleasure'],
    prompt: "[Press 'Continue' to proceed]</br></br>", 
    require_movement: true,
    slider_width: window.innerWidth-570,
    trial_duration: 7000,
    data: {trialType:'rating'},
    on_start: function(){
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.width=window.innerWidth-470+'px'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.height='50%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='470px'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop=window.innerHeight*0.2+'px'
        document.getElementById("service").style.width='420px'
        document.getElementById("service").style.height='300px'
        document.getElementById("service").style.marginTop=window.innerHeight*0.25+'px'
        document.getElementById("service").style.marginLeft='50px'
        document.getElementById('table-left').style.marginTop=(window.innerHeight*0.1)*0.09+'px'
        document.getElementById('table-right').style.marginTop=(window.innerHeight*0.1)*0.09+'px'
        document.getElementById('table-bottom').style.marginTop=(window.innerHeight*0.3)*0.09+'px'
        document.getElementById('food-left').style.marginTop=(window.innerHeight*0.1)*0.3+'px'
        document.getElementById('food-right').style.marginTop=(window.innerHeight*0.1)*0.3+'px'
    },
    on_finish: function(data){
        data.rating = jsPsych.data.get().last().values()[0].response
        data.rating_reaction = jsPsych.data.get().last().values()[0].rt
        data.rating_period = ratings[num_ratings]
        data.rating_reward = reward[trial_count]
        if (dual==1){
            data.rating_state = num_foods.toString()
        }else{
            data.rating_state = num_foods_single.toString()
        }
        saveTaskData(true)
        num_ratings+=1
        count_since_rating=0
        if (jsPsych.data.get().last().values()[0].response==null){
            non_response+=1
            if (non_response>9){
                saveIncompleteData()
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='100%'
                document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='0%'
                document.getElementById("service").style.width='0'
                document.getElementById("service").style.height='0'
                document.getElementById("service").style.marginLeft='0'
                jsPsych.endExperiment('Unfortunately the number of missed ratings permitted has been exceeded. The experiment is not valid and has to be terminated.</br><b>Please return your submission.</b>')
            }
        }
        // countdown = window.setInterval(function(){document.getElementById('countdown').style.strokeDashoffset=(parseInt(document.getElementById('countdown').style.strokeDashoffset)+8.95).toString()},100)
        // countdown_stop = window.setTimeout(function(){
        //     clearInterval(countdown);jsPsych.finishTrial()},time_remaining)
        // time_start = new Date().getTime()
        // console.log(time_start)
    }
}
var total_reward

var feedback = {
    type: jsPsychHtmlButtonResponseDisabled,
    stimulus: '',
    choices: [],
    prompt: "happy",
    on_start: function(feedback){
        document.getElementById("service").style.width='0'
        document.getElementById("service").style.height='0'
        document.getElementById("service").style.marginLeft='0'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.width='100%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginLeft='0%'
        document.getElementsByClassName("jspsych-content-wrapper")[0].style.marginTop='15%'
        document.getElementById('guided_instructions').textContent = ''
        if (dual==0){
            var num_pizza = 8 - num_foods_single[0]
            total_reward = num_pizza/8
            feedback.prompt = "The group you served today are...</br></br><b>"+Math.round(total_reward*100)+" out of 100</b></br></br>happy"
            feedback.stimulus = '<img src="assets/man_happy.png" height="80px"></img></br>';
            for (let i=0;i<16;i++){
                document.querySelectorAll(".customer")[i].style.opacity=100
            }
        }else{
            var num_pizza = 8 - num_foods[0]
            var num_burger = 8 - num_foods[1]
            if (reward[trial_count]==0){
                total_reward = (num_pizza+num_burger)/16
                feedback.prompt = "The group you served today are...</br></br><b>"+Math.round(total_reward*100)+" out of 100</b></br></br>happy"
                feedback.stimulus = '<img src="assets/boy_happy.png" height="80px"></img></br>';
            }
            if (reward[trial_count]==1){
                total_reward = num_pizza*num_burger/64
                feedback.prompt = "The group you served today are...</br></br><b>"+Math.round(total_reward*100)+" out of 100</b></br></br>happy"
                feedback.stimulus = '<img src="assets/woman_happy.png" height="80px"></img></br>';
            }
            if (reward[trial_count]==2){
                total_reward = Math.sqrt((num_pizza**2)+(num_burger**2))/Math.sqrt((8**2)+(8**2))
                feedback.prompt = "The group you served today are...</br></br><b>"+Math.round(total_reward*100)+" out of 100</b></br></br>happy"
                feedback.stimulus = '<img src="assets/child_happy.png" height="80px"></img></br>';
            }
        }
    },
    trial_duration: 4000,
    data: {trialType:'feedback'},
    on_load: function(){
        document.getElementsByClassName("jspsych-html-button-response-button")[0].style.visibility='hidden'
    },
    on_finish: function(data){
        if (no_forced[trial_count]==1){
            num_forced+=1
        }
        data.feedback_value = total_reward
        customers = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]
    },
}

var end_screen = {
	type: jsPsychHtmlButtonResponse,
	timing_post_trial: 0,
	choices: ['End Task'],
	is_html: true,
	stimulus: 'You have finished. <br>Thank you for your contribution to science. <br><br><b> PLEASE CLICK END TASK TO SUBMIT THE TASK TO PROLIFIC </b>.',
	on_start: function(){
		saveEndData();
	},
	on_finish: function(){
		window.location = "https://app.prolific.com/submissions/complete?cc=C1GN82NW";
	}, 
}; 


var loop_practice_trial = {
    timeline: [choice_trial,post_choice_emotion],
    loop_function: function(){
        if (customer<12){
            return true
        }else{return false}
    },
    on_timeline_finish: function(){
        customer+=1
    }
}

var conditional_pleasure = {
    timeline: [pleasure_rating],
    conditional_function: function(){
        if (count_since_rating==ratings[num_ratings]){
            return true
        }else{return false}
    }
}

var loop_single_trial = {
    timeline: [choice_trial,post_choice_emotion,conditional_pleasure],
    loop_function: function(){
        if (customer<num_customers[trial_count]){
            return true
        }else{return false}
    },
    on_timeline_finish: function(){
        customer+=1
    }
}

var loop_single_trials = {
    timeline: [loop_single_trial,feedback],
    loop_function: function(){
        if (trial_count<10){
            return true
        }else{return false}
    },
    on_timeline_finish: function(){
        trial_count+=1
        customer = 0
        num_foods_single = [8]
        food_selection = []
        document.getElementById('countdown').style.strokeDashoffset=0
        for (let i=0;i<16;i++){
            document.querySelectorAll(".customer")[i].src='assets/'+customer_image+'_sad.png'
            if (document.querySelectorAll(".food")[i]!=undefined){
                document.querySelectorAll(".food")[i].src=''
            }
        }
    }
}

var guided_trial = {
    timeline: [choice_trial,post_choice_emotion],
    loop_function: function(){
        if (customer<num_customers[trial_count]){
            return true
        }else{return false}
    },
    on_timeline_finish: function(){
        customer+=1
    }
}

var guided_loop = {
    timeline: [main_task_customers,guided_trial,feedback],
    repetitions: 3,
    on_timeline_start: function(){
        guided = 1
    },
    on_timeline_finish: function(){
        guided = 0
        trial_count+=1
    }
}

var loop_choice_trial = {
    timeline: [choice_trial,post_choice_emotion,conditional_pleasure],
    loop_function: function(){
        if (customer<num_customers[trial_count]){
            return true
        }else{return false}
    },
    on_timeline_finish: function(){
        customer+=1
    }
}

var loop_trials = {
    timeline: [main_task_customers,loop_choice_trial,feedback],
    loop_function: function(){
        if (trial_count<num_customers.length){
            return true
        }else{return false}
    },
    on_timeline_finish: function(){
        trial_count+=1
    }
}

timeline = []

timeline.push(consent_trial,preload,qu_instructions,questionnaire_phq,questionnaire_pvss,first_instructions,loop_single_trials,instructions,loop_practice_trial,main_task_1,main_task_2,main_task_3,guided_loop,loop_trials,end_screen)
jsPsych.run(timeline)