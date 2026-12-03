import fs from 'fs';

function    calculateVector(fromY: number, toY: number, fromX: number, toX: number): number[2] {
    return [ toY - fromY, toX - fromX ];
}

function    applyVector(point: number[2], vector: number[2]): number[2] {
    return [ point[0] + vector[0], point[1] + vector[1] ];
}

function    isInBounds(y: number, x: number, size: number): boolean {
    return (y >= 0 && y < size && x >= 0 && x < size);
}

function    countSquares(grid: Array< string >, y: number, x: number): number {
    const   A_point: number[2] = [ y, x ],
        len = grid.length;
    let count = 0;

    let i = 0;
    while (grid[y + i]) {
        let j = 1;
        while (grid[y + i][x + j]) {
            if (grid[y + i][x + j] === '#') {
                const   B_point: number[2] = [ y + i, x + j ];
                // calculate vector AB
                const   AB_vector = calculateVector(A_point[0], B_point[0], A_point[1], B_point[1]);
                // calculate orthogonal vector AC
                const   C_point: number[2] = [ y + j, x - i ];
                console.log("C_point: ", C_point);
                if (!(isInBounds(C_point[0], C_point[1], len)) || grid[C_point[0]][C_point[1]] !== '#') {
                    console.log("break len = ", len);
                    break;
                }
                const   D_point: number[2] = applyVector(C_point, AB_vector);
                if (isInBounds(D_point[0], D_point[1], len) && (grid[D_point[0]][D_point[1]]) === '#')
                    count++;
            }
            j++;
        }
        i++;
    }
    console.log(count);
    return count;
}

fs.readFile('./test30.txt', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    const   grid: Array< string > = data.toString().split('\n');
    const len = grid.length;
    console.log(grid);
    let count = 0;

    for (let i = 0; grid[i]; i++) {
        for (let j = 0; grid[i][j]; j++) {
            if (grid[i][j] === '#') {
                count += countSquares(grid, i, j); 
            }
        }
    }
    console.log("count = ", count);
})