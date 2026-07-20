let buttons = document.getElementsByClassName("btn");

let counter = 1;
let gameOver = false;
let winner = null;

let player1 = "Player 1";
let player2 = "Player 2";

let playerX = null;
let playerY = null;

let A = false; // Bot plays X
let B = false; // Bot plays O

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];


// -------------------------
// Submit Players
// -------------------------

const submitBtn = document.getElementById("submit");

submitBtn.addEventListener("click", () => {

    let p1 = document.getElementById("P1");
    let p2 = document.getElementById("P2");

    player1 = p1.value.trim();
    player2 = p2.value.trim();

    A = false;
    B = false;

    if(player1 === "" && player2 === "")
    {
        alert("Both cannot be bots");
        player1 = prompt("Enter the name for Player 1 ");
        p1.value = player1;
        player2 = prompt("Enter the name for Player 2 ");
        p2.value = player2;
    }
    else if(player1 === "")
    {
        player1 = "Bot";
        p1.value = "Bot";
        A = true;
    }
    else if(player2 === "")
    {
        player2 = "Bot";
        p2.value = "Bot";
        B = true;
    }

    playerX = p1.closest(".player-card");
    playerY = p2.closest(".player-card");

    if(A)
    {
        setTimeout(botMove,400);
    }

});


// -------------------------
// Check Winner
// -------------------------

function checkWinner()
{
    for(let pattern of winPattern)
    {
        let a = buttons[pattern[0]].innerText;
        let b = buttons[pattern[1]].innerText;
        let c = buttons[pattern[2]].innerText;

        if(a !== "" && a===b && b===c)
        {
            gameOver = true;
            winner = a;

            buttons[pattern[0]].classList.add("winner");
            buttons[pattern[1]].classList.add("winner");
            buttons[pattern[2]].classList.add("winner");

            setTimeout(()=>{

                if(winner==="X")
                {
                    alert("Winner is " + player1);

                    if(playerX)
                        playerX.style.background="linear-gradient(135deg,#22c55e,#16a34a)";
                }
                else
                {
                    alert("Winner is " + player2);

                    if(playerY)
                        playerY.style.background="linear-gradient(135deg,#22c55e,#16a34a)";
                }

            },600);

            return;
        }
    }

    if(isBoardFull())
    {
        gameOver=true;

        setTimeout(()=>{
            alert("Draw");
        },300);
    }
}


// -------------------------
// Human Click
// -------------------------

function action(btn)
{

    if(gameOver) return;

    if(btn.innerText!=="") return;

    if(counter%2!==0)
    {
        if(A) return;

        btn.innerText="X";
    }
    else
    {
        if(B) return;

        btn.innerText="O";
    }

    counter++;

    checkWinner();

    if(gameOver) return;

    if(counter%2!==0 && A)
    {
        setTimeout(botMove,400);
    }

    if(counter%2===0 && B)
    {
        setTimeout(botMove,400);
    }

}



// -------------------------
// Bot Move
// -------------------------

function botMove()
{

    if(gameOver) return;

    let empty=[];

    for(let btn of buttons)
    {
        if(btn.innerText==="")
        {
            empty.push(btn);
        }
    }

    if(empty.length===0) return;

    let random=Math.floor(Math.random()*empty.length);

    let btn=empty[random];

    if(counter%2!==0)
    {
        btn.innerText="X";
    }
    else
    {
        btn.innerText="O";
    }

    counter++;

    checkWinner();

    if(gameOver) return;

    // Bot vs Bot

    if((counter%2!==0 && A) || (counter%2===0 && B))
    {
        setTimeout(botMove,400);
    }

}



// -------------------------
// Board Full
// -------------------------

function isBoardFull()
{
    for(let btn of buttons)
    {
        if(btn.innerText==="")
            return false;
    }

    return true;
}



// -------------------------
// Button Events
// -------------------------

for(let btn of buttons)
{
    btn.addEventListener("click",()=>action(btn));
}



// -------------------------
// Reset
// -------------------------

const resetBtn=document.getElementById("resetBtn");

resetBtn.addEventListener("click",()=>{

    for(let btn of buttons)
    {
        btn.innerText="";
        btn.className="btn";
    }

    counter=1;
    gameOver=false;
    winner=null;

    if(playerX)
        playerX.style.background="white";

    if(playerY)
        playerY.style.background="white";

    // If X is Bot, let it play first after reset
    if(A)
    {
        setTimeout(botMove,400);
    }

});