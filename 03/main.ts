import fs from 'fs';

fs.readFile('./input.txt', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    const   grid: Array< string > = data.toString().split('\r\n');
    let count = 0;

    for (let i = 0; grid[i]; i++) {
        for (let j = 0; grid[i][j]; j++) {
            if (grid[i][j] === '#') {
                for (let k = 1; grid[i][j + k] && grid[i + k] && grid[i + k][j + k]; k++) {
                    if (grid[i][j + k] === '#' &&
                        grid[i + k][j] === '#' &&
                        grid[i + k][j + k] === '#')
                        count++;
                }
            }
        }
    }
    console.log("count = ", count);
})