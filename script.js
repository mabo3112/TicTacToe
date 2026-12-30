
const gamestatus = document.getElementById('game-status');
const gameBoardElement = document.getElementById('game-board');
const cells = gameBoardElement.querySelectorAll('.cell');
const restartButton = document.getElementById('restart-button');
let cellIndex;

let gameRunning = true;

gameBoardElement.addEventListener('click', function(event) {
    if (!gameRunning) {
        return;
    }
    console.log("Cell clicked:", event.target);
    const cell = event.target.closest('.cell');
    if (!cell || !gameBoardElement.contains(cell)) return;

    cellIndex = Number(cell.dataset.index);
    if (!Number.isInteger(cellIndex) || cellIndex < 0 || cellIndex > 8) return;
    console.log("Cell index:", cellIndex);
    makeTurn(cellIndex);
});

restartButton.addEventListener('click', function() {
    gameRunning = true;
    restartButton.style.visibility = 'hidden';
    playGame();
});


function GameBoard(player1, player2) {
    const board = Array(9).fill(null);
    const getBoard = () => board;
    const makeMove = (index, player) => {
        if (board[index] === null) {
            board[index] = player.getName();
            return true;
        }
        return false;
    };
    const checkWinner = () => {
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
        for (const combination of winningCombinations) {
            const [a, b, c] = combination;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        return null;
    };
    const drawBoard = () => {
        console.log("Current Board:");
        console.log(board.slice(0, 3).join(" | "));
        console.log(board.slice(3, 6).join(" | "));
        console.log(board.slice(6, 9).join(" | "));

        if (currentPlayer === player1) {
            cells[cellIndex].textContent = player1.getName();
        } else {
            cells[cellIndex].textContent = player2.getName();
        }
    };
    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = null;
            cells[i].textContent = '';
        }
    };
    const endGame = (winner) => {
        gameRunning = false;
        restartButton.style.visibility = 'visible';
        console.log("Game Over!");
        if (winner) {
            console.log("Player " + winner + " wins!");
            gamestatus.textContent = "Player " + winner + " wins!";
        } else {
            console.log("It's a draw!");
            gamestatus.textContent = "It's a draw!";
        }
    };
    return {
        getBoard,
        makeMove,
        checkWinner,
        drawBoard,
        resetBoard,
        endGame
    };
}


function createPlayer(name) {
    const getName = () => name;
    return {
        getName
    };
}

function playGame() {
gameBoard.resetBoard();
console.log("Game started!");
console.log("Player 1: " + player1.getName());
console.log("Player 2: " + player2.getName());
console.log("Player 1: " + player1.getName() + " goes first.");
gamestatus.textContent = "Current Player: " + currentPlayer.getName();
}

function makeTurn(cellIndex) {
    if (gameBoard.makeMove(cellIndex, currentPlayer)) {
        gameBoard.drawBoard();
        const winner = gameBoard.checkWinner();
        if (winner) {
            console.log("Player " + winner + " wins!");
            gamestatus.textContent = "Player " + winner + " wins!";
            gameBoard.endGame(winner);
        } else if (gameBoard.getBoard().every(cell => cell !== null)) { 
            gameBoard.endGame(null);
        } else {
            currentPlayer = currentPlayer === player1 ? player2 : player1;
            console.log("Current Player: " + currentPlayer.getName());
            gamestatus.textContent = "Current Player: " + currentPlayer.getName();
        }
    }
}


const player1 = createPlayer('X');
const player2 = createPlayer('O');
const gameBoard = GameBoard(player1, player2);
let currentPlayer = player1;

playGame();



