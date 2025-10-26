/*

general plan 



Piece
- rotate piece function
- create piece
- move piece left
- move piece right
- move piece down

constants
- array of piece options
  - each piece is 2d array with the boxes filled in that make the shape

Board
  - mergePiece()
  - lineClears()
  - createEmptyGrid()
  - isValidPosition()

Renderer
  - renderGame(state)

Main

  State
    - board
      - 10 x 20 2d array
      - 1 for occupied and 0 for not occupied
    - current piece
      - 2d array as well
      - x coordinate of top left block
      - y coordinate of top left block
    - score
      - number starting at zero
    - gameOver boolean
      - true if game has ended

  gameTick
    If Piece can Move down 
      movePieceDown()
    else If piece cant move down
      mergePiece()
      lineClears()
      spawnNewPiece()
      gameOver = checkGameOver()
    drawBoard()

  
  spawnNewPiece()
    currentPiece = newPiece()

  playGame()
    Every second 
      if !gameOver
        gameTick()
      if gameOver
        stop time loop

  newGame()
    refreshState()
    playGame()

  refreshState()
    set piece to a random piece
    set piece location to top middle
    set gameOver to false
    clear the board
    clear the score

  handleKeyPress(event)
    if gameOver return
    check if piece to that direction is valid
      if valid, updatestate  
  
*/

const state = {
  board: newBoard(),
  piece: newPiece(),
}

function newBoard() {
  return [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  ];
}

