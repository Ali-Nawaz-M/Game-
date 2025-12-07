const board = document.getElementById("board");
let cells = [];
let currentPlayer = "X";
let scoreX = 0, scoreO = 0;
let timer = 0;
let timeInterval;

function startTimer(){
    timer = 0;
    clearInterval(timeInterval);
    timeInterval = setInterval(()=>{
        timer++;
        document.getElementById("timer").innerText = "Time: " + timer + "s";
    },1000);
}

function createBoard(){
    board.innerHTML = "";
    cells = [];

    for(let i=0;i<9;i++){
        let cell = document.createElement("div");
        cell.classList.add("cell");

        cell.addEventListener("click", ()=> handleClick(i));

        board.appendChild(cell);
        cells.push(cell);
    }

    startTimer();
}

function handleClick(i){
    if(cells[i].innerText !== "") return;

    cells[i].innerText = currentPlayer;

    // click animation
    cells[i].style.transform = "scale(1.3)";
    setTimeout(()=>cells[i].style.transform="scale(1)",200);

    if(checkWin()){
        clearInterval(timeInterval);
        setTimeout(()=> alert(currentPlayer + " Wins!"), 150);

        if(currentPlayer === "X") scoreX++;
        else scoreO++;

        updateScore();
        return;
    }

    if(cells.every(c => c.innerText !== "")){
        clearInterval(timeInterval);
        setTimeout(()=> alert("Draw Match!"), 150);
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkWin(){
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return wins.some(w => 
        cells[w[0]].innerText === currentPlayer &&
        cells[w[1]].innerText === currentPlayer &&
        cells[w[2]].innerText === currentPlayer
    );
}

function updateScore(){
    document.getElementById("score").innerText = 
    `X: ${scoreX} | O: ${scoreO}`;
}

function restartGame(){
    currentPlayer = "X";
    createBoard();
}

createBoard();
