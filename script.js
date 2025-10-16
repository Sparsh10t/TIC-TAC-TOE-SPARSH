const boxes = document.querySelectorAll('.box');
const score = document.querySelector('.score');
const restartBtn = document.querySelector('.restart');

let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const winning = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function clickBox(e) {
  const i = e.target.dataset.index;
  if (board[i] !== '' || !gameActive) return;
  board[i] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (winning.some(w => board[w[0]] && board[w[0]] === board[w[1]] && board[w[0]] === board[w[2]])) {
    score.textContent = currentPlayer + ' Wins!';
    gameActive = false;
    return;
  }

  if (!board.includes('')) {
    score.textContent = 'Draw!';
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function restartGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  boxes.forEach(b => b.textContent = '');
  score.textContent = 'Winner !!';
  currentPlayer = 'X';
  gameActive = true;
}

boxes.forEach(b => b.addEventListener('click', clickBox));
restartBtn.addEventListener('click', restartGame);
