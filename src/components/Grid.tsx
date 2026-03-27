import type { Grid } from "../types/game";
import Cell from "./Cell";

type Props = {
  grid: Grid;
  setGrid: React.Dispatch<React.SetStateAction<Grid>>;
  gameOver: boolean;
  setGameOver: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function GridComponent({ grid, setGrid, gameOver, setGameOver }: Props) {
  return (
    <div className="grid-container">
      {grid.map((row, i) => (
        <div key={i} className="grid-row">
          {row.map((cell, j) => (
            <Cell
              key={`${i}-${j}`}
              cell={cell}
              row={i}
              col={j}
              grid={grid}
              setGrid={setGrid}
              gameOver={gameOver}
              setGameOver={setGameOver}
            />
          ))}
        </div>
      ))}
    </div>
  );
}