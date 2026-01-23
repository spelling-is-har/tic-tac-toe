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
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (gameBoard[i][j] === position) {
          gameBoard[i][j] = player.piece;
          console.table(gameBoard);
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
    return false;
  };

  const buildBoard = () => {
    for (let row in gameBoard) {
      for (let column in gameBoard[row]) {
        const boardContainer = document.querySelector(".board-container");

        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.innerText = gameBoard[row][column];
        boardContainer.append(cell);
      }
    }
  };

  return { gameBoard, makeMove, checkWinner, buildBoard };
})();

// function to create a new player with a name and a piece assignment
function Player(name, piece) {
  this.name = name;
  this.piece = piece;
}

const player1 = new Player("Jon", "x");
const player2 = new Player("Maddy", "o");

gameState.buildBoard();

// playgame disabled whilst building UI
// playGame(player1, player2, gameState);

function playRound(player, move, gameState) {
  gameState.makeMove(player, move);
  const winner = gameState.checkWinner();
  if (winner) {
    return winner;
  } else {
    return false;
  }
}

// playGame commented out whilst building UI

// function playGame(player1, player2, gameState) {
//   //9 is the maxiumum number of moves that can be made in the game, if no winner has been found by the 9th move then the game will be a draw
//   const maxMoves = 9;

//   // variable to keep track of the winner state. If round is false then there has not been a winner
//   let round = false;

//   for (let i = 0; i < maxMoves; i++) {
//     //if round is truthy then that is the winner
//     if (round) {
//       console.log("The game is over and " + round + " won");
//       return;
//     }
//     let move = prompt("choose your move");
//     //keeps track of whether i is odd or even to ensure that the players are taking turns.
//     if (i % 2 === 0) {
//       round = playRound(player1, Number(move), gameState);
//     } else {
//       round = playRound(player2, Number(move), gameState);
//     }
//   }
//   console.log("Draw baby");
// }
