// QUIZ QUESTIONS

const quiz = [
{
question: "Which language is used for web styling?",
options: ["HTML","CSS","Python","Java"],
answer: "CSS"
},

{
question: "Which language runs in the browser?",
options: ["Java","C","Python","JavaScript"],
answer: "JavaScript"
},

{
question: "What does API stand for?",
options: ["Application Programming Interface","Advanced Program Internet","Applied Programming Internet","None"],
answer: "Application Programming Interface"
},

{
question: "Which tag is used for JavaScript?",
options: ["<script>","<js>","<javascript>","<code>"],
answer: "<script>"
},

{
question: "Which property makes responsive design?",
options: ["flex","media query","padding","margin"],
answer: "media query"
}

];

let index = 0;
let score = 0;

const question = document.getElementById("question");
const options = document.getElementById("options");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

// Load Question
function loadQuestion(){

let q = quiz[index];
question.innerText = q.question;

options.innerHTML="";

q.options.forEach(opt=>{
let btn = document.createElement("button");
btn.innerText = opt;

btn.onclick = function(){

if(opt === q.answer){
score++;
}

index++;

if(index < quiz.length){
loadQuestion();
}
else{
showResult();
}

}

options.appendChild(btn);

});

}

// Show Result
function showResult(){

question.innerText = "Quiz Completed!";
options.innerHTML="";
nextBtn.style.display="none";

result.innerText = "Your Score: " + score + " / " + quiz.length;

restartBtn.style.display="inline";

}

// Restart Quiz
restartBtn.onclick = function(){
index = 0;
score = 0;
restartBtn.style.display="none";
nextBtn.style.display="inline";
result.innerText="";
loadQuestion();
}

// Load first question
loadQuestion();


// API FETCH (Joke API)

function getJoke(){

fetch("https://official-joke-api.appspot.com/random_joke")
.then(response => response.json())
.then(data => {

document.getElementById("joke").innerText =
data.setup + " 😂 " + data.punchline;

});

}