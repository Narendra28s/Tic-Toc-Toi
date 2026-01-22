let boxes = document.querySelectorAll("#box");
let resetbtn = document.querySelector("#reset-game");
let msgcont = document.querySelector(".msg_container");
let msg  = document.querySelector("#msg");
let newGame = document.querySelector("#new-game")

let turnO = true;

let WinnerPtn = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
       if(turnO){
        box.innerHTML = "O";
        box.style.color = "blue";
        turnO=false;
       }else{
        box.innerHTML = "X";
        box.style.color = "rgb(220, 53, 69)"
        turnO = true;
       }
       box.disabled = true;
       CheckWinner();
    });

});

const resetGame =()=>{
    turnO = true;
    enableBox();
    msgcont.classList.add('hide');
}

const disableBox = ()=>{
    for (let box of boxes){
        box.disabled = true;
    }
}
const enableBox = ()=>{
    for (let box of boxes){
        box.disabled = false;
        box.innerHTML = "";
    }
}
const ShowWinner = (Winner)=>{
    msg.innerHTML = `Congratulations ! Winner is ${Winner}`;
    msgcont.classList.remove("hide");
    msg.classList.add("colorful");
    msgcont
    disableBox();
}

const CheckWinner=()=>{
    for (let pattern of WinnerPtn){
            let pos1val = boxes[pattern[0]].innerHTML;
            let pos2val = boxes[pattern[1]].innerHTML;
            let pos3val = boxes[pattern[2]].innerHTML;
            if( pos1val !== "" && pos2val !== "" && pos3val !== ""){
                if(pos1val === pos2val && pos2val === pos3val){
                    ShowWinner(pos1val);
                }
            }
    };
}

resetbtn.addEventListener("click",resetGame);
newGame.addEventListener("click",resetGame);