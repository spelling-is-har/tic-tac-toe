//Gameboard object
function game() {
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
        }
      }
    }
    console.table(gameBoard);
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
  };

  return { gameBoard, makeMove, checkWinner };
}

function Player(name, piece) {
  this.name = name;
  this.piece = piece;
}

const gameState = game();

const player1 = new Player("Jon", "x");
const player2 = new Player("Maddy", "o");
