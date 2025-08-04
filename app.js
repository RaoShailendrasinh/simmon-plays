let gameSeq = [];
let userSeq = [];

let btn = ["red","yellow","green","purple"];

let h2 = document.querySelector("h2"); 
let started = false;
let level = 0;

document.addEventListener("keypress", function(){
    if(started == false) {
        console.log("game started");
        started = true;
        levelup();
    };  
});

function gameFlash(btn) {
    btn.classList.add("flash");

    setTimeout(function (){
        btn.classList.remove("flash");
    }, 250);
};

function userFlash(btn) {
    btn.classList.add("userFlash");

    setTimeout(function (){
        btn.classList.remove("userFlash");
    }, 250);
};

function levelup(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let rendomIdx = Math.floor(Math.random () * 4);
    let rendomColor = btn[rendomIdx];
    let rendomBtn = document.querySelector(`.${rendomColor}`);
    gameSeq.push(rendomColor);
    console.log(gameSeq);
    gameFlash(rendomBtn);
};

function checkAns (idx){
    if(userSeq[idx]===gameSeq[idx]){
       if(userSeq.length==gameSeq.length){
        setTimeout(levelup,1000);
       }
    } else {
        h2.innerHTML = `GameOver! your score was <b>${level}</b> <br/>press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "aqua";
        },150);
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFlash(btn);

    usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);

    checkAns(userSeq.length-1);
};

let allbtns = document.querySelectorAll(".btn");

for(let btn of allbtns) {
    btn.addEventListener("click", btnPress );
};

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}