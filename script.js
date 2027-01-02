
const gamestatus = document.getElementById('game-status');
const gameBoardElement = document.getElementById('game-board');
const cells = gameBoardElement.querySelectorAll('.cell');
const restartButton = document.getElementById('restart-button');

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
    gameBoard.makeMove(cellIndex);
});

restartButton.addEventListener('click', function() {
    gameRunning = true;
    restartButton.style.visibility = 'hidden';
    gameBoard.resetBoard();
});


const gameBoard = (() => {
    const board = Array(9).fill(null);
    const getBoard = () => board;
    const makeMove = (index) => {
        if (board[index] === null) {
            board[index] = players.getCurrentPlayer().getName();
        } else {
            return;
        }
        drawBoard(index);
        const winner = gameBoard.checkWinner();
        if (winner) {
            console.log("Player " + winner + " wins!");
            gamestatus.textContent = "Player " + winner + " wins!";
            endGame(winner);
        } else if (getBoard().every(cell => cell !== null)) { 
            endGame(null);
        } else {
            players.setCurrentPlayer(players.getCurrentPlayer() === players.getPlayer1() ? players.getPlayer2() : players.getPlayer1());
            console.log("Current Player: " + players.getCurrentPlayer().getName());
            gamestatus.textContent = "Current Player: " + players.getCurrentPlayer().getName();
        }
    }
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
    const drawBoard = (index) => {
        console.log("Current Board:");
        console.log(board.slice(0, 3).join(" | "));
        console.log(board.slice(3, 6).join(" | "));
        console.log(board.slice(6, 9).join(" | "));

        if (players.getCurrentPlayer() === players.getPlayer1()) {
            cells[index].textContent = players.getPlayer1().getName();
        } else {
            cells[index].textContent = players.getPlayer2().getName();
        }
    };
    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = null;
            cells[i].textContent = '';
        }
        console.log("Game started!");
        console.log("Player 1: " + players.getPlayer1().getName());
        console.log("Player 2: " + players.getPlayer2().getName());
        console.log("Player 1: " + players.getPlayer1().getName() + " goes first.");
        gamestatus.textContent = "Current Player: " + players.getCurrentPlayer().getName();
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
})();


const players = (() => {
    const createPlayer = name => ({
        getName: () => name
    });

    let player1 = createPlayer("X");
    let player2 = createPlayer("O");
    let currentPlayer = player1;

    return {
        getPlayer1: () => player1,
        getPlayer2: () => player2,
        getCurrentPlayer: () => currentPlayer,
        setCurrentPlayer: player => {
            currentPlayer = player;
        },
        setPlayers: (name1, name2) => {
            player1 = createPlayer(name1);
            player2 = createPlayer(name2);
            currentPlayer = player1;
        }
    };
})();

gameBoard.resetBoard();



