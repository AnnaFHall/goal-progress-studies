var likert_scale_teps = [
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
var pvss_scale = [
    "Extremely untrue of me",
    "Very untrue of me",
    "Moderately untrue of me",
    "Slightly untrue of me",
    "Neutral",
    "Slightly true of me",
    "Moderately true of me",
    "Very true of me",
    "Extremely true of me"
]

var questionnaire_teps = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 1</h1>" +
    "<p>Please read each statement carefully and decide how true that statement is for you in general.</p>" +
    "<p>Please respond to all items.</p>" +
    "<p>In the rare case where you have never had the experience described, think about the most similar experience you've had and make your response.</p>"
], 
    questions: [
      {prompt: "When something exciting is coming up in my life, I really look forward to it", labels: likert_scale_teps, required: true},
      {prompt: "The sound of crackling wood in the fireplace is very relaxing", labels: likert_scale_teps, required: true},
      {prompt: "When I think about eating my favourite food, I can almost taste how good it is", labels: likert_scale_teps, required: true},
      {prompt: "I love the sound of rain on the windows when I'm lying on my warm bed", labels: likert_scale_teps, required: true},
      {prompt: "The smell of freshly cut grass is enjoyable to me", labels: likert_scale_teps, required: true},
      {prompt: "I enjoy taking a deep breath of fresh air when I walk outside", labels: likert_scale_teps, required: true},
      {prompt: "I don't look forward to things like eating out at restaurants", labels: likert_scale_teps, required: true},
      {prompt: "A hot cup of coffee or tea on a cold morning is very satisfying to me", labels: likert_scale_teps, required: true},
      {prompt: "I love it when people play with my hair", labels: likert_scale_teps, required: true},
      {prompt: "I really enjoy the feeling of a good yawn", labels: likert_scale_teps, required: true},
      {prompt: "When I'm on the way to an amusement park, I can hardly wait to ride the roller coaster", labels: likert_scale_teps, required: true},
      {prompt: "I get so excited the night before a major holiday I can hardly sleep", labels: likert_scale_teps, required: true},
      {prompt: "I appreciate the beauty of a fresh snowfall", labels: likert_scale_teps, required: true},
      {prompt: "When I think of something tasty, like a chocolate chip cookie, I have to have one", labels: likert_scale_teps, required: true},
      {prompt: "Looking forward to a pleasurable experience is in itself pleasurable", labels: likert_scale_teps, required: true},
      {prompt: "I look forward to a lot of things in my life", labels: likert_scale_teps, required: true},
      {prompt: "When ordering something off the menu, I imagine how good it will taste", labels: likert_scale_teps, required: true},
      {prompt: "When I hear about a new movie starring my favourite actor, I can't wait to see it", labels: likert_scale_teps, required: true}],
    scale_width: 1000
};

var questionnaire_apathy = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 3</h1>" +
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
      {prompt: "I have motivation", labels: likert_scale_ap, required: true}]
};

var questionnaire_phq = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 1</h1>" +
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
    data:{trialType:'questionnaire'}
};
var questionnaire_hopelessness = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 3</h1>" +
    "<p>Please answer each question by selecting TRUE or FALSE based on how you've been feeling for the past week prior to answering this assessment.</p>" +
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
      {prompt: "All I can see ahead of me is unpleasantness rather than pleasantness", labels: likert_scale_hope, required: true},
      {prompt: "I don't expect to get what I really want", labels: likert_scale_hope, required: true},
      {prompt: "When I look ahead to the future, I expect I will be happier than I am now", labels: likert_scale_hope, required: true},
      {prompt: "Things just don't work out the way I want them to", labels: likert_scale_hope, required: true},
      {prompt: "I have great faith in the future", labels: likert_scale_hope, required: true},
      {prompt: "I never get what I want so it's foolish to want anything", labels: likert_scale_hope, required: true},
      {prompt: "It is very unlikely that I will get any real satisfaction in the future", labels: likert_scale_hope, required: true},
      {prompt: "The future seems vague and uncertain to me", labels: likert_scale_hope, required: true},
      {prompt: "I can look forward to more good times than bad times", labels: likert_scale_hope, required: true},
      {prompt: "There's no use in really trying to get something I want because I probably won't get it", labels: likert_scale_hope, required: true}
    ]
};

var questionnaire_pvss = {
    type: jsPsychSurveyLikert,
    preamble: ["<h1>Questionnaire 2</h1>" +
        'Please indicate to what extent these statements describe your <b><u>responses over the last two weeks, including today.</u></br>'+ 
        'Did you NOT have this experience? No problem. Please indicate how you <u>would have responded</u> if you had experienced the situation over the last two weeks.</b></br>' +
        'Please consider only the aspect of the situation that is described, paying particular attention to the <u>underlined text</u>. For example, if the statement says, "<u>I wanted</u> to meet new people," rate how much you wanted or would have wanted to meet new people over the last two weeks, assuming that the opportunity presented itself. Do not consider what the situation would have required of you or whether it would have been possible for you to meet people.' 
    ],
    questions: [
        {prompt: 'I <u>savoured</u> my first bite of food after feeling hungry', labels:pvss_scale, required:true},
        {prompt: 'I <u>put energy</u> into activities I enjoy', labels:pvss_scale, required:true},
        {prompt: 'I <u>was delighted</u> to catch a breath of fresh air outdoors', labels:pvss_scale, required:true},
        {prompt: 'I <u>wanted</u> to spend time with people I know', labels:pvss_scale, required:true},
        {prompt: 'A fun activity during the weekend sustained my good mood <u>throughout the new week</u>', labels:pvss_scale, required:true},
        {prompt: 'It <u>felt good</u> to have physical contact with someone I felt close to', labels:pvss_scale, required:true},
        {prompt: 'I <u>expected</u> to enjoy a brief moment outdoors', labels:pvss_scale, required:true},
        {prompt: 'I <u>looked forward</u> to hearing feedback on my work', labels:pvss_scale, required:true},
        {prompt: 'I <u>expected</u> to enjoy my meals ', labels:pvss_scale, required:true},
        {prompt: 'Receiving praise about my work made me feel pleased <u>for the rest of the day</u>', labels:pvss_scale, required:true},
        {prompt: 'I <u>looked forward</u> to spending time with others', labels:pvss_scale, required:true},
        {prompt: 'I <u>wanted</u> to accomplish goals I set for myself', labels:pvss_scale, required:true},
        {prompt: 'I <u>expected</u> to enjoy being hugged by someone I love', labels:pvss_scale, required:true},
        {prompt: 'I <u>wanted</u> to participate in a fun activity with friends', labels:pvss_scale, required:true},
        {prompt: 'I <u>worked hard</u> to earn positive feedback on my projects', labels:pvss_scale, required:true},
        {prompt: 'I <u>looked forward</u> to an upcoming meal', labels:pvss_scale, required:true},
        {prompt: 'I <u>felt pleased</u> when I reached a goal I set for myself', labels:pvss_scale, required:true},
        {prompt: 'Getting a hug from someone close to me made me happy <u>even after</u> we parted', labels:pvss_scale, required:true},
        {prompt: 'I <u>expected</u> to master the tasks I undertook', labels:pvss_scale, required:true},
        {prompt: 'I <u>actively pursued</u> activities I thought would be fun', labels:pvss_scale, required:true},
        {prompt: 'I <u>went out of my way</u> to admire the beauty around me', labels:pvss_scale, required:true},
    ],
    data:{trialType:'questionnaire'}
}
