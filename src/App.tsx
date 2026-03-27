import { useEffect, useState } from "react"
import type { Grid } from "./types/game"
import { calculateAdjacents, createEmptyGrid, placeMines, MINE_COUNT } from "./utils/gameLogic";
import GridComponent from "./components/Grid";
import "./App.css";


export default function App() {

  const [grid, setGrid] = useState<Grid>([]);
  const [gameOver, setGameOver] = useState(false);

  function initGame() {
    let newGrid = createEmptyGrid();
    newGrid = placeMines(newGrid);
    newGrid = calculateAdjacents(newGrid);
    setGrid(newGrid);
    setGameOver(false);
  }

  useEffect(() => {
    initGame();
  }, [])

  const flagCount = grid.flat().filter(c => c.isFlagged).length;
  const minesLeft = MINE_COUNT - flagCount;

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>Minesweeper</h1>
        <p>Clear the board without hitting any mines</p>
      </div>
      
      <div className="status-bar">
        <div className="status-item">
          <span className="status-icon">💣</span>
          <span className="status-value">{minesLeft}</span>
        </div>
        
        <button className="reset-btn" onClick={initGame}>
          {gameOver ? "Try Again" : "New Game"}
        </button>
        
        <div className="status-item">
          <span className="status-icon">🚩</span>
          <span className="status-value">{flagCount}</span>
        </div>
      </div>
      
      <GridComponent grid={grid} setGrid={setGrid} gameOver={gameOver} setGameOver={setGameOver} />
      
      <div className="instructions">
        <p><span>Left click</span> to reveal • <span>Right click</span> to flag</p>
      </div>
    </div>
  )
}
