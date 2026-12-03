import fs from 'fs';

// function    logWrap(grid: Array< string >, y: number, x: number) {

// }

function    countSquares(grid: Array< string >, y: number, x: number): number {
    let count = 0;

    for (let i = 1; grid[y + i]; i++) {
        for (let j = 1; grid[y + i][x + j]; j++) {
            if (grid[y + i][x + j] === '#') {
                
            }
        } 
    }

    return count;
}

fs.readFile('./test30.txt', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    const   grid: Array< string > = data.toString().split('\r\n');
    let count = 0;

    for (let i = 0; grid[i]; i++) {
        for (let j = 0; grid[i][j]; j++) {
            if (grid[i][j] === '#') {
                count += countSquares(grid, i, j); 
                // for (let k = 1; grid[i][j + k]; k++) {

                // for (let k = 1; grid[i][j + k] && grid[i + k] && grid[i + k][j + k]; k++) {
                    // console.log("i = ", i, " j = ", j);
                    // if (grid[i][j + k] === '#' &&
                    //     grid[i + k][j] === '#' &&
                    //     grid[i + k][j + k] === '#')
                    //     count++;
                    // count += countSquares(grid, i, j, k);
                
            }
        }
    }
    console.log("count = ", count);
})