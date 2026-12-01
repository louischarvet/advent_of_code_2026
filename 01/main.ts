import fs from 'fs';

fs.readFile('./input.txt', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    const lines: Array< string > = data.toString().split("\r");
    const array: Array< {
        value: number,
        occurence: number
    } > = [];

    lines.forEach((line) => {
        const   value: number = Number.parseInt(line);
        const   element = array.find((e) => {
            return e.value === value;
        });

        if (element !== undefined) {
            element.occurence++;
        } else {
            array.push({
                value: value,
                occurence: 0
            });
        }
    });

    array.sort((a, b) => {
        // for part 1
        return b.occurence - a.occurence;

        // for part 2
        // return a.occurence - b.occurence;
    });

    const result = array[0].value * array[1].value * array[2].value;
    console.log(result);
})