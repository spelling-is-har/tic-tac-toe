//Gameboard object
const gameState = (function () {
  //using blank strings to break up the gameboard array to allow for checks to see if there are contiguous naughts or crosses
  let gameBoard = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
  ];

  const resetGameboard = () => {
    gameBoard = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
    ];
  };

  //function to edit the gameboard array and change one of the numbers
  const makeMove = (player, position) => {
    //if the position is not a number than someone has moved there and therefore it is not a valid move.
    if (!Number.isInteger(position)) {
      throw Error("Someone else has moved there!");
    }
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (gameBoard[i][j] === position) {
          gameBoard[i][j] = player.piece;
          console.table(gameBoard);
          gameController.addTurn();
          return;
        }
      }
    }
    throw Error("That was not a valid move");
  };

  const checkWinner = (player) => {
    //loops over the outer gameboard array and checks for matches in the row
    for (let i = 0; i < 3; i++) {
      if (
        gameBoard[i][0] === gameBoard[i][1] &&
        gameBoard[i][0] === gameBoard[i][2]
      ) {
        return player;
      }
    }

    //loops over the columns and checks for matches in the columns
    for (let i = 0; i < 3; i++) {
      if (
        gameBoard[0][i] === gameBoard[1][i] &&
        gameBoard[0][i] === gameBoard[2][i]
      ) {
        return player;
      }
    }

    //check diagonal
    if (
      gameBoard[1][1] === gameBoard[0][0] &&
      gameBoard[1][1] === gameBoard[2][2]
    ) {
      return player;
    } else if (
      gameBoard[1][1] === gameBoard[0][2] &&
      gameBoard[1][1] === gameBoard[2][0]
    ) {
      return player;
    }

    //checks for draw first by making sure that there are no numbers left
    let drawCount = 9;
    for (let row in gameBoard) {
      for (let column in gameBoard[row]) {
        if (Number.isInteger(gameBoard[row][column])) drawCount--;
      }
    }

    if (drawCount === 9) return "draw";

    //returns false if there was no winners or it was not a draw
    return false;
  };

  const buildBoard = () => {
    const boardContainer = document.querySelector(".board-container");

    boardContainer.innerHTML = "";

    for (let row in gameBoard) {
      for (let column in gameBoard[row]) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.id = gameBoard[row][column];

        //Check to see if a move has been made on this cell. If it has, then display it
        if (!Number.isInteger(gameBoard[row][column])) {
          cell.innerText = gameBoard[row][column];
          cell.classList.add(gameBoard[row][column]);
        }

        cell.addEventListener("click", (event) => {
          // cell.innerText = gameController.checkTurn().piece;
          gameController.playRound(
            gameController.checkTurn(),
            gameBoard[row][column],
            gameState,
          );
          buildBoard();
        });
        boardContainer.append(cell);
      }
    }
  };

  return { makeMove, checkWinner, buildBoard, resetGameboard };
})();

const gameController = (function () {
  let player1 = null;
  let player2 = null;
  //plays a round
  function playRound(player, move, gameState) {
    gameState.makeMove(player, move);
    const winner = gameState.checkWinner(player);
    console.log(winner.name + " wins");

    // Displays the game state to the user
    const gameStateDisplay = document.querySelector(".game-state-display");
    if (winner === "draw") {
      gameStateDisplay.innerText = "Draw";
    } else if (winner) {
      gameStateDisplay.innerText = winner.name + " wins";
    } else {
      gameStateDisplay.innerText = checkTurn().name + "'s turn.";
    }
  }

  //keeps track of which players turn it is using odds or even.
  let turn = 0;
  const checkTurn = () => {
    if (turn % 2 === 0) {
      return player1;
    } else {
      return player2;
    }
  };

  //function to iterate over turns
  const addTurn = () => ++turn;

  //function to reset turns for the start of a new game
  const resetTurns = () => (turn = 0);

  //sets the players
  const playerSetter = (playerOne, playerTwo) => {
    if (!playerOne || !playerTwo) throw Error("Both players not set");
    player1 = playerOne;
    player2 = playerTwo;
  };

  return {
    playRound,
    checkTurn,
    addTurn,
    playerSetter,
    resetTurns,
  };
})();

// function to create a new player with a name and a piece assignment
function Player(name, piece) {
  this.name = name;
  this.piece = piece;
}

//player creation
const playersForm = document.querySelector("#players");
playersForm.addEventListener("submit", (event) => {
  event.preventDefault();

  //resets game array and builds a new gameboard
  gameState.resetGameboard();
  gameState.buildBoard();

  //resets the turns counter
  gameController.resetTurns();

  //sets players
  const player1 = new Player(document.querySelector("#player-one").value, "x");

  const player2 = new Player(document.querySelector("#player-two").value, "o");
  gameController.playerSetter(player1, player2);

  const gameStateDisplay = document.querySelector(".game-state-display");
  gameStateDisplay.innerText = gameController.checkTurn().name + "'s turn.";
});

gameState.buildBoard();
