const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
const winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8], 
  [0,3,6], [1,4,7], [2,5,8], 
  [0,4,8], [2,4,6]           
];
function renderBoard() {
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const cellElement = document.createElement("div");
    cellElement.classList.add("cell");
    cellElement.textContent = cell;
    cellElement.addEventListener("click", () => handleCellClick(index));
    boardElement.appendChild(cellElement);
  });
}
function handleCellClick(index) {
  if (board[index] !== "" || gameOver) return;

  board[index] = currentPlayer;
  renderBoard();
  checkGameStatus();
  if (!gameOver) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusElement.textContent = `Player ${currentPlayer}'s turn`;
  }
}
function checkGameStatus() {
  for (const combo of winningCombinations) {
    const [a, b, c] = combo;
    if (
      board[a] && board[a] === board[b] && board[a] === board[c]
    ) {
      gameOver = true;
      highlightWinningCells(combo);
      statusElement.textContent = `🎉 Player ${board[a]} wins!`;
      return;
    }
  }
  if (!board.includes("")) {
    gameOver = true;
    statusElement.textContent = "It's a draw!";
  }
}
function highlightWinningCells(indices) {
  const cells = document.querySelectorAll(".cell");
  indices.forEach(i => cells[i].classList.add("winner"));
}
function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  statusElement.textContent = "Player X's turn";
  renderBoard();
}
resetBtn.addEventListener("click", resetGame);
renderBoard();