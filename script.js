//TODO:
// if its a draw

//Gameboard object
const gameState = (function () {
  //using blank strings to break up the gameboard array to allow for checks to see if there are contiguous naughts or crosses
  const gameBoard = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
  ];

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

  const checkWinner = () => {
    //loops over the outer gameboard array and checks for matches in the row
    for (let i = 0; i < 3; i++) {
      if (
        gameBoard[i][0] === gameBoard[i][1] &&
        gameBoard[i][0] === gameBoard[i][2]
      ) {
        console.log(gameBoard[i][0] + " wins horizontally");
        return gameBoard[i][0];
      }
    }

    //loops over the columns and checks for matches in the columns
    for (let i = 0; i < 3; i++) {
      if (
        gameBoard[0][i] === gameBoard[1][i] &&
        gameBoard[0][i] === gameBoard[2][i]
      ) {
        console.log(gameBoard[0][i] + " wins vertically");
        return gameBoard[0][i];
      }
    }

    //check diagonal
    if (
      gameBoard[1][1] === gameBoard[0][0] &&
      gameBoard[1][1] === gameBoard[2][2]
    ) {
      console.log(gameBoard[1][1] + " wins diagonally");
      return gameBoard[1][1];
    } else if (
      gameBoard[1][1] === gameBoard[0][2] &&
      gameBoard[1][1] === gameBoard[2][0]
    ) {
      console.log(gameBoard[1][1] + "wins diagonally");
      return gameBoard[1][1];
    }

    //checks for draw first by making sure that there are no numbers left
    let drawCount = 9;
    for (let row in gameBoard) {
      for (let column in gameBoard[row]) {
        if (Number.isInteger(gameBoard[row][column])) drawCount--;
      }
    }

    if (drawCount === 9) return "This game is a draw";

    return false;
  };

  const buildBoard = () => {
    for (let row in gameBoard) {
      for (let column in gameBoard[row]) {
        const boardContainer = document.querySelector(".board-container");

        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.innerText = gameBoard[row][column];

        cell.addEventListener("click", (event) => {
          gameController.playRound(
            gameController.checkTurn(),
            gameBoard[row][column],
            gameState,
          );
        });
        boardContainer.append(cell);
      }
    }
  };

  return { makeMove, checkWinner, buildBoard };
})();

const gameController = (function () {
  //plays a round
  function playRound(player, move, gameState) {
    gameState.makeMove(player, move);
    const winner = gameState.checkWinner();
    console.log(winner + " wins");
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

  const addTurn = () => ++turn;

  return { playRound, checkTurn, addTurn };
})();

// function to create a new player with a name and a piece assignment
function Player(name, piece) {
  this.name = name;
  this.piece = piece;
}

const player1 = new Player("Jon", "x");
const player2 = new Player("Maddy", "o");

gameState.buildBoard();
