import type { Cell as CellType, Grid } from "../types/game";

type Props = {
    cell: CellType;
    row: number;
    col: number;
    grid: Grid;
    setGrid: React.Dispatch<React.SetStateAction<Grid>>;
    gameOver: boolean;
    setGameOver: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Cell({ cell, row, col, grid, setGrid, gameOver, setGameOver }: Props) {

    function handleClick() {
        if (gameOver || cell.isRevealed || cell.isFlagged) return;

        setGrid(prev => {
            const newGrid = prev.map(r => r.map(c => ({ ...c })));

            const current = newGrid[row][col];
            current.isRevealed = true;

            if (current.isMine) {
                setGameOver(true);
            }

            return newGrid;
        });
    }

    function handleRightClick(e: React.MouseEvent) {
        e.preventDefault();
        if (gameOver || cell.isRevealed) return;

        setGrid(prev => {
            const newGrid = prev.map(r => r.map(c => ({ ...c })));

            const current = newGrid[row][col];
            current.isFlagged = !current.isFlagged;

            return newGrid;
        });
    }

    function getDisplay() {
        if (cell.isFlagged && !cell.isRevealed) return "🚩";
        if (!cell.isRevealed) return "";
        if (cell.isMine) return "💣";
        return cell.adjacentMines || "";
    }

        function getCellClass() {
            let classes = ["cell"];
            
            if (cell.isRevealed) {
                classes.push("cell-revealed");
                if (cell.isMine) {
                    classes.push("cell-mine");
                } else if (cell.adjacentMines > 0) {
                    classes.push(`cell-${cell.adjacentMines}`);
                }
            } else if (cell.isFlagged) {
                classes.push("cell-flagged");
            } else {
                classes.push("cell-hidden");
            }
            
            return classes.join(" ");
        }

    const isGameWon = grid.flat().every(
        cell => cell.isMine || cell.isRevealed
    );

    if (isGameWon && !gameOver) {
        setGameOver(true);
    }

    return (
        <button
            className={getCellClass()}
            onClick={handleClick}
            onContextMenu={handleRightClick}
            disabled={gameOver && !cell.isRevealed}
        >
            {getDisplay()}
        </button>
    );
}