import type { Grid } from "../types/game";

export const GRID_SIZE = 10;
export const MINE_COUNT = 10;

export function createEmptyGrid(): Grid {
    return Array.from({ length: GRID_SIZE }, () =>
        Array.from({ length: GRID_SIZE }, () => ({
            isMine: false,
            isRevealed: false,
            isFlagged: false,
            adjacentMines: 0,
        }))
    )
}

export function placeMines(grid: Grid): Grid {
    let minesPlaced = 0;

    while (minesPlaced < MINE_COUNT) {
        const row = Math.floor(Math.random() * GRID_SIZE);
        const col = Math.floor(Math.random() * GRID_SIZE);

        if (!grid[row][col].isMine) {
            grid[row][col].isMine = true;
            minesPlaced++
        }
    }

    return grid
}

export function calculateAdjacents(grid: Grid): Grid {
    const directions = [-1, 0, 1];

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            if (grid[row][col].isMine) continue;

            let count = 0;

            directions.forEach(dx => {
                directions.forEach(dy => {
                    const newRow = row + dx;
                    const newCol = col + dy;

                    if (
                        newRow >= 0 &&
                        newRow < GRID_SIZE &&
                        newCol >= 0 &&
                        newCol < GRID_SIZE &&
                        grid[newRow][newCol].isMine
                    ) {
                        count++
                    }

                })
            })

            grid[row][col].adjacentMines = count;
        }

    }
    return grid
}