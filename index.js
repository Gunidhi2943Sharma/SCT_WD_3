const board = document.getElementById("board");
const status = document.getElementById("status");
let cells = [];
let gameOver = false;
let currentPlayer = "X";
let mode = null;

function setMode(selectedMode) {
    mode = selectedMode;
    resetGame();
    status.textContent = mode === "pvp" ? "Player X's turn" : "Your turn (X)";
}

function createBoard() {
    board.innerHTML = "";
    cells = [];
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.addEventListener("click", () => handleMove(i));
        board.appendChild(cell);
        cells.push("");
    }
}

function handleMove(index) {
    if (cells[index] !== "" || gameOver || !mode) return;

    if (mode === "pvp") {
        cells[index] = currentPlayer;
        updateBoard();
        if (checkWin(currentPlayer)) {
            status.textContent = `🎉 Player ${currentPlayer} wins!`;
            highlightWin(currentPlayer);
            gameOver = true;
        } else if (!cells.includes("")) {
            status.textContent = "🤝 It's a draw!";
            gameOver = true;
        } else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            status.textContent = `Player ${currentPlayer}'s turn`;
        }
    } else if (mode === "pvc") {
        cells[index] = "X";
        updateBoard();
        if (checkWin("X")) {
            status.textContent = "🎉 You win!";
            highlightWin("X");
            gameOver = true;
        } else if (cells.includes("")) {
            setTimeout(computerMove, 500);
        } else {
            status.textContent = "🤝 It's a draw!";
            gameOver = true;
        }
    }
}

function computerMove() {
    let emptyIndexes = cells.map((val, i) => val === "" ? i : null).filter(i => i !== null);
    let randomIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];
    cells[randomIndex] = "O";
    updateBoard();
    if (checkWin("O")) {
        status.textContent = "💻 Computer wins!";
        highlightWin("O");
        gameOver = true;
    } else if (!cells.includes("")) {
        status.textContent = "🤝 It's a draw!";
        gameOver = true;
    }
}

function updateBoard() {
    board.childNodes.forEach((cell, i) => {
        cell.textContent = cells[i];
        cell.classList.remove("winner");
    });
}

function checkWin(player) {
    const wins = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    return wins.find(combo => combo.every(i => cells[i] === player));
}

function highlightWin(player) {
    const winCombo = checkWin(player);
    if (winCombo) {
        winCombo.forEach(i => {
            board.childNodes[i].classList.add("winner");
        });
    }
}

function resetGame() {
    gameOver = false;
    currentPlayer = "X";
    createBoard();
    if (mode === "pvp") {
        status.textContent = "Player X's turn";
    } else if (mode === "pvc") {
        status.textContent = "Your turn (X)";
    } else {
        status.textContent = "Choose a mode to start";
    }
}

createBoard();