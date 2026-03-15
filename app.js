let gameseq = [];
let userseq = [];
let heading = document.querySelector("h2");

let started = false;
let level = 0;

let arr = ["red" , "green" , "blue" , "yellow"];

document.addEventListener("keypress" , 
    function(){
        if(started == false){
            started = true;
            console.log("Game Started"); 
            levelUp();
        }else{
            
            reset();
        }
         
    }
)

function checkAns(idx){
    
    if(gameseq[idx] === userseq[idx]){
        if(gameseq.length == userseq.length){
            levelUp();
        }
    }else if(idx == 3){
        heading.innerText = "woooooooo hooooooo you doing excellent !!!!";
    }
    else{
        heading.innerHTML = `Game over ! Your score was <b>${level} </b> <br> Please try Again`;
        document.querySelector("body").style.backgroundColor = "red";
            setTimeout(
                function(){
                     document.querySelector("body").style.backgroundColor = "white";
                },200
            )
    }
    
}

function levelUp(){
    userseq = [];
    level++;
    heading.innerText = `level ${level}`;

    let random = Math.floor(Math.random() * 4);
    let randomColor = arr[random];
    let randombtn = document.querySelector(`.${randomColor}`);
    gameseq.push(randomColor);
    console.log(gameseq);
    gameflash(randombtn);

}

function userflash(btn){
    
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    } , 280
)
}


function gameflash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    } , 500
)
}

function btnpress(){
    let btn = this;
     userflash(btn);
     let usercolor = btn.getAttribute("id");
     userseq.push(usercolor);
     checkAns(userseq.length-1);
}

let allbtn = document.querySelectorAll(".btn");

for(btn of allbtn){
    btn.addEventListener("click" , btnpress
    )
}

function reset(){
    gameseq = [];
    userseq = [];
    level = 0;
    started = false;

}