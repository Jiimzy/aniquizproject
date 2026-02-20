
const questions = [
  {
    q:"Who wants to become Hokage?",
    options:["Naruto","Luffy","Ichigo","Tanjiro"],
    answer:"Naruto",
    bg: "images/naruto.jpg"
  },
  {
    q:"Who is Goku's rival?",
    options:["Vegeta","Naruto","Sasuke","Gojo"],
    answer:"Vegeta",
    bg: "images/dbz.jpg.jpg"
  },
  {
    q:"Which anime features Titans?",
    options:["Bleach","Attack on Titan","One Piece","Black Clover"],
    answer:"Attack on Titan",
    bg: "images/aot.jpg.jpg"
  },
  {
    q:"Who is the Pirate King?",
    options:["Shanks","Luffy","Gol D Roger","Whitebeard"],
    answer:"Gol D Roger",
    bg: "images/onepiece.jpg.jpeg"
  },
  {
    q:"Who is the captain of Squad 11 in Bleach?",
    options:["Byakuya","Kenpachi","Hitsugaya","Aizen"],
    answer:"Kenpachi",
    bg: "images/bleach.jpg.jpeg"
  },
  {
    q:"What is Tanjiro’s breathing style?",
    options:["Water Breathing","Flame Breathing","Wind Breathing","Thunder Breathing"],
    answer:"Water Breathing",
    bg: "images/ds.jpg.jpeg"
  },
  {
    q:"Who is known as the Strongest Sorcerer?",
    options:["Sukuna","Gojo","Itadori","Megumi"],
    answer:"Gojo",
    bg: "images/jjk.jpg.jpeg"
  },
  {
    q:"What is Luffy’s Devil Fruit?",
    options:["Flame-Flame","Gum-Gum","Dark-Dark","Ice-Ice"],
    answer:"Gum-Gum",
    bg: "images/onepiece.jpg.jpeg"
  },
  {
    q:"Who killed Itachi Uchiha?",
    options:["Naruto","Sasuke","Madara","Obito"],
    answer:"Sasuke",
    bg: "images/naruto.jpg"
  },
  {
    q:"Which anime has Alchemists?",
    options:["Fullmetal Alchemist","Fairy Tail","Bleach","Death Note"],
    answer:"Fullmetal Alchemist",
    bg: "images/fma.jpg.jpg"
  },
  {
    q:"Who uses the Death Note?",
    options:["L","Light Yagami","Near","Mikasa"],
    answer:"Light Yagami",
    bg: "images/deathnote.png.png"
  },
  {
    q:"Who is the main protagonist of Black Clover?",
    options:["Yuno","Asta","Noelle","Yami"],
    answer:"Asta",
    bg: "images/blackclover.png.png"
  },
  {
    q:"Who is known as the Flame Hashira?",
    options:["Rengoku","Giyu","Sanemi","Tengen"],
    answer:"Rengoku",
    bg: "images/ds.jpg.jpeg"
  },
  {
    q:"What is the name of Ichigo’s sword?",
    options:["Zangetsu","Senbonzakura","Ryujin Jakka","Tensa"],
    answer:"Zangetsu",
    bg: "images/bleach.jpg.jpeg"
  },
  {
    q:"Who is the strongest Saiyan?",
    options:["Goku","Vegeta","Broly","Gohan"],
    answer:"Goku",
    bg: "images/dbz.jpg.jpg"
  }
];
let wrongAnswers = [];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const resultEl = document.getElementById("result");
const progressBar = document.getElementById("progressBar");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion(){
    const q = questions[current];
    document.body.style.backgroundImage = `url(${q.bg})`;
    questionEl.textContent = q.q;
    answersEl.innerHTML = "";
    resultEl.innerHTML = ""; 

    progressBar.style.width = (current/questions.length)*100 + "%";

    q.options.forEach(opt=>{
        const btn = document.createElement("button");
        btn.className="option-btn";
        btn.textContent=opt;

 btn.onclick = () => {
    // Disable all buttons so user can't click again
    const allBtns = answersEl.querySelectorAll("button");
    allBtns.forEach(b => b.disabled = true);

    // Highlight correct and wrong
    allBtns.forEach(b => {
        if(b.textContent === questions[current].answer){
            b.classList.add("correct"); // ✅ green
        }
        if(b === btn && b.textContent !== questions[current].answer){
            b.classList.add("wrong");   // ❌ red
        }
    });

    // Track wrong answers only
    if(btn.textContent !== questions[current].answer){
        wrongAnswers.push({
            question: questions[current].q,
            selected: btn.textContent,
            correct: questions[current].answer
        });
    } else {
        score++;
        confettiEffect();
    }

    setTimeout(()=>{
        current++;
        if(current < questions.length){
            loadQuestion();
        } else {
            showResult();
        }
    }, 800); // delay so user can see color feedback
};




        answersEl.appendChild(btn);
    });
}

function showResult(){
    questionEl.textContent = "✨ Quiz Completed ✨";
    answersEl.innerHTML = "";
    progressBar.style.width = "100%";

    let html = `<p>Score: ${score} / ${questions.length}</p><hr><h5>Corrections:</h5>`;

    if(wrongAnswers.length === 0){
        html += "<p>You got everything correct! 🔥</p>";
    } else {
        wrongAnswers.forEach(item=>{
            html += `<div style="text-align:left; margin-bottom:10px;">
                        <strong>Question:</strong> ${item.question}<br>
                        ❌ Your Answer: ${item.selected}<br>
                        ✅ Correct Answer: ${item.correct}
                     </div><hr>`;
        });
    }

    resultEl.innerHTML = html;
    restartBtn.classList.remove("d-none");
}


restartBtn.onclick = () => {
    current = 0;
    score = 0;
    wrongAnswers = [];
    resultEl.innerHTML = "";
    restartBtn.classList.add("d-none");
    loadQuestion();
};



function confettiEffect(){
    for(let i=0;i<20;i++){
        const conf=document.createElement("div");
        conf.style.position="absolute";
        conf.style.width="6px";
        conf.style.height="6px";
        conf.style.background="white";
        conf.style.top=Math.random()*window.innerHeight+"px";
        conf.style.left=Math.random()*window.innerWidth+"px";
        conf.style.animation="float 2s linear";
        document.body.appendChild(conf);
        setTimeout(()=>conf.remove(),2000);
    }
}

function createBubbles(){
    const container=document.getElementById("bubble-container");
    for(let i=0;i<30;i++){
        const bubble=document.createElement("div");
        bubble.classList.add("bubble");
        const size=Math.random()*40+20;
        bubble.style.width=size+"px";
        bubble.style.height=size+"px";
        bubble.style.left=Math.random()*100+"%";
        bubble.style.animationDuration=(6+Math.random()*6)+"s";
        container.appendChild(bubble);
    }
}


createBubbles();
loadQuestion();

const bgMusic = document.getElementById("bgMusic");

// Play music on first click anywhere
let musicStarted = false;
document.addEventListener("click", () => {
    if(!musicStarted){
        bgMusic.play().catch(e => console.log(e));
        musicStarted = true;
    }
}, {once:true});

const homeScreen = document.getElementById("homeScreen");
const quizContainer = document.getElementById("quizContainer");
const startQuizBtn = document.getElementById("startQuizBtn");

startQuizBtn.onclick = () => {
    homeScreen.classList.add("d-none");
    quizContainer.classList.remove("d-none");

    loadQuestion(); // start quiz
};

document.addEventListener("DOMContentLoaded", function(){

    const musicBtn = document.getElementById("musicToggle");
    const bgMusic = document.getElementById("bgMusic");

    if(!musicBtn || !bgMusic) return; // prevents breaking other code

    musicBtn.addEventListener("click", function(){

        if(bgMusic.paused){
            bgMusic.play().catch(e => console.log(e));
            musicBtn.textContent = "🔊 Music On";
        } else {
            bgMusic.pause();
            musicBtn.textContent = "🔇 Music Off";
        }

    });

});
