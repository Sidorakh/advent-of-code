const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('\n');

module.exports.part_1 = ()=>{
    /** @type {Map<string,number>[]} */
    const columns = [];
    for (let i=0;i<input[0].length;i++) {
        columns.push(new Map());
    }
    for (let i=0;i<input.length;i++) {
        for (let c=0;c<input[0].length;c++) {
            const char = input[i][c]
            columns[c].set(char,(columns[c].get(char) || 0) + 1);
        }
    }

    let decoded = '';
    for (const col of columns) {
        const entries = [...col.entries()].map(v=>({char: v[0], count: v[1]})).sort((a,b)=>b.count-a.count);
        decoded += entries[0].char;
    }
    console.log(`Decoded message: ${decoded}`)
}

module.exports.part_2 = ()=>{
    /** @type {Map<string,number>[]} */
    const columns = [];
    for (let i=0;i<input[0].length;i++) {
        columns.push(new Map());
    }
    for (let i=0;i<input.length;i++) {
        for (let c=0;c<input[0].length;c++) {
            const char = input[i][c]
            columns[c].set(char,(columns[c].get(char) || 0) + 1);
        }
    }

    let decoded = '';
    for (const col of columns) {
        const entries = [...col.entries()].map(v=>({char: v[0], count: v[1]})).sort((a,b)=>a.count-b.count);
        decoded += entries[0].char;
    }
    console.log(`Decoded message: ${decoded}`)
}