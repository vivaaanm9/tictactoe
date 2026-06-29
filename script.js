let counter = 1;
let gameOver = false;
let buttons = document.getElementsByClassName("btn");
let winner  = null;
let player1 = "Player 1";
let player2 = "Player 2";
let playerX = null;
let playerY = null;
const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

let submitBtn = document.getElementById("submit");
submitBtn.addEventListener("click",()=>
{
    playerX = document.getElementById("P1")
    player1 = playerX.value;
    playerX = playerX.closest('.player-card');
    playerY = document.getElementById("P2")
    player2 = playerY.value;
    playerY = playerY.closest('.player-card');    
});

const check = () =>{
    for(let i of winPattern)
    {
        let pos1 = buttons[i[0]].innerText;
        let pos2 = buttons[i[1]].innerText;
        let pos3 = buttons[i[2]].innerText;
        
        if(pos1 !== "" && pos1==pos2 && pos2 == pos3)
        {
            buttons[i[0]].classList.add("winner");
            buttons[i[1]].classList.add("winner");
            buttons[i[2]].classList.add("winner");
            gameOver = true;
            winner = pos1;
            if(winner!=null)
            {
                if(winner == 'X')
                {
                    alert('Game Over Winner is '+player1);
                    playerX.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
                }
                else
                {
                    playerY.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
                    alert('Game Over Winner is '+player2);
                }
            }
        }
    }
}
const action = (btn) =>{
    if(gameOver === false)
    {
    if(btn.innerText == "")
    {
        if(counter%2== 0)
        {
            btn.innerText = "O";
        }
        else{
            btn.innerText = "X";
        } 
            counter++;
    }
        check();
    }
    if(counter>9)
    {
        if(winner == null)
                alert("Draw");
    }

};

let btn1 = document.getElementById("btn1");
btn1.addEventListener("click",() => action(btn1));

let btn2 = document.getElementById("btn2");
btn2.addEventListener("click",() => action(btn2));

let btn3 = document.getElementById("btn3");
btn3.addEventListener("click",() => action(btn3));

let btn4 = document.getElementById("btn4");
btn4.addEventListener("click",() => action(btn4));

let btn5 = document.getElementById("btn5");
btn5.addEventListener("click",() => action(btn5));

let btn6 = document.getElementById("btn6");
btn6.addEventListener("click",() => action(btn6));

let btn7 = document.getElementById("btn7");
btn7.addEventListener("click",() => action(btn7));

let btn8 = document.getElementById("btn8");
btn8.addEventListener("click",() => action(btn8));

let btn9 = document.getElementById("btn9");
btn9.addEventListener("click",() => action(btn9));


let resetBtn = document.getElementById("resetBtn");
resetBtn.addEventListener("click",() => {
for(let btn of buttons){
    btn.innerText = "";
    btn.style.background = 'linear-gradient(145deg,#ffffff,#eef6ff)';
    gameOver = false;
    counter = 1;
}
 playerX.style.background = 'white';
    playerY.style.background = 'white';
});