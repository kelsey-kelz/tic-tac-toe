const h1 = document.querySelector("h1");
h1.addEventListener("click", (e) => {
    alert("You did it!");
})

const Game = () => {
    let board = ['','','','','','','','',''];
    let currentPlayer = 'X';
    let gameOver = false;

    const getBoard = () => board;
    const getCurrentPlayer = () => currentPlayer;
    const isGameOver = () => gameOver;

    const makeMove = (index) => {
        if (gameOver || index < 0 || index >= 9 || board[index] !=='') {
            return false;
        }
        board[index] = currentPlayer;
        if (checkWin()) {
            gameOver = true;
            return true;
        }
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        return true;
    };

    const checkWin = () => {
        const winConditions = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6],
        ];
        for (let condition of winConditions) {
            if (
                board[condition[0]] !== '' &&
                board[condition[0]] === board[condition[1]] &&
                board[condition[1]] === board[condition[2]]
            ) {
                return true;
            }  
        }
        return false;
    }
    return { getBoard, getCurrentPlayer, isGameOver, makeMove };
};

const renderBoard = (game) => {
    const board = game.getBoard();
    const container = document.getElementById("game-board");
    container.innerHTML = '';
    board.forEach((cell, index) => {
        const cellElement = document.createElement("div");
        cellElement.className = "cell";
        cellElement.textContent = cell;
        cellElement.dataset.index = index;
        container.appendChild(cellElement);
    })
}

document.getElementById("game-board").addEventListener("click", (e) => {
    if (e.target.className === "cell") {
        const index = e.target.dataset.index;
        game.makeMove(index);
        renderBoard(game);
    }
})


const game = Game();
renderBoard(game);
