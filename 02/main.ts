import fs from 'fs';

function    rearrangeProgram(field: string, input: string): string {
    let program: string = "";

    for (let i = 0; i < 6; i++) {
        for (let j = 0; input[j]; j++)
            if ((i === 0 && field[i] === input[j]) || field[6 - i] === input[j])
                program += input[j];
    }
    return program;
}

fs.readFile('./input.txt', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    const   field: string = "roygbv";
    const   program: string = rearrangeProgram(field, data.toString());
    let count: number = 0;

    for (let i = 0, j = i; program[i]; i++) {
        if (program[i] === field[j % 6]) {
            count += 6;
        } else {
            while (program[i] !== field[j % 6]) {
                j++;
                count++;
            }
        }
    }
    console.log("count = ", count);
})