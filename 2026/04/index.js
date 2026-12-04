const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('\n');

module.exports.part_1 = ()=>{
    let total = 0;
    for (const code of input) {
        for (let length=1;length<=code.length;length++) {
            const pattern = [...code.slice(0,length+1)];
            let valid = true;
            for (let i=0;i<code.length;i++) {
                if (pattern[i % length] == '?') {
                    pattern[i % length] = code[i];
                }
                if (pattern[i % length] != code[i] && code[i] != '?') {
                    valid = false;
                    break;
                }
            }
            if (valid) {
                total += length;
                break;
            }
        }
    }
    console.log(`Total instructions: ${total}`);
}

module.exports.part_2 = ()=>{
    let total = 0;
    const code = input.join('');
    for (let length=1;length<=code.length;length++) {
        const pattern = [...code.slice(0,length+1)];
        let valid = true;
        for (let i=0;i<code.length;i++) {
            if (pattern[i % length] == '?') {
                pattern[i % length] = code[i];
            }
            if (pattern[i % length] != code[i] && code[i] != '?') {
                valid = false;
                break;
            }
        }
        if (valid) {
            total += length;
            break;
        }
    }
    console.log(`Total instructions: ${total}`);
}