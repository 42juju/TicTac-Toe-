const cells = document.querySelectorAll(".cell");
const statustext = document.getElementById("status");
const resetButton = document.getElementById("reset");

// Global vars 
let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5], 
    [6, 7, 8],
    [0, 3, 6], 
    [1, 4, 7], 
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6] 

];

//Handle player clicking cell 
cells.forEach(cell => {
    cell.addEventListener("click", function() {
        const index = this.dataset.index;

        //check if cell is occupied or game ended
        if (board[index] !==""|| !gameActive){
            return;
        }

        //place player's symbol
        board[index] = currentPlayer;
        this.textContent = currentPlayer;

        //check for winner
        checkWinner();
    });
});

function checkWinner(){
    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ){
            statustext.textContent ="Player" + currentPlayer + " Wins!";
        }
    }
    //check for draw
    if (!board.includes("")){
        statustext.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }
    // Switch players
    currentPlayer = currentPlayer === "X" ? "0" : "X";

    statustext.textContent = "Player " + currentPlayer + "'s Turn";

    //restart game
    resetButton.addEventListener("click", function(){

        board = ["", "", "", "", "", "", "", "", ""];

        currentPlayer = "X";
        gameActive = true;

        statustext.textContent = "Player X's Turn";

        cells.forEach(cell => {
            cell.textContent = "";
        });
    });
}
