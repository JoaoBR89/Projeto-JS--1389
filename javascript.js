
let playerName = "";
let playerActive = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();
  if (nameInput === "") {
    alert("Informe seu nome para jogar");
    return;
  }
  playerName = nameInput;
  document.getElementById("namePrompt").style.display = "none";
  document.getElementById("gameArea").style.display = "block";
  statusDisplay.textContent = `${playerName}, você marca X. Sua vez!`;
}

const statusDisplay = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

const winningConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", () => {
    const index = cell.getAttribute("data-index");
    if (board[index] === "" && gameActive && playerActive === "X") {
      makeMove(index, "X");
      if (gameActive) {
        setTimeout(aiMove, 800); // Delay para a IA jogar
      }
    }
  });
});

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;
  checkResult();
  playerActive = player === "X" ? "O" : "X";
  if (gameActive) {
    statusDisplay.textContent = `Jogador ${playerName} é sua vez`;
  }
}

function aiMove() {
  // IA jogadora, criada com auxílio do Copilot
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      makeMove(i, "O");
      break;
    }
  }
}

function checkResult() {
  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      statusDisplay.textContent = `Jogador ${board[a]} venceu!`;
      gameActive = false;
      return;
    }
  }

  if (!board.includes("")) {
    statusDisplay.textContent = "É um empate!";
    gameActive = false;
  }
}

function restartGame() {
  location.reload();
}
