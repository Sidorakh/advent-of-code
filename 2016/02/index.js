const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('\n').map(v=>v.split(''));


module.exports.part_1 = ()=>{
    let x = 1;
    let y = 1;
    const code = []
    const keypad = ['123','456','789'];
    for (const line of input) {
        for (const dir of line) {
            if (dir == 'U') {
                y -= 1;
            }
            if (dir == 'D') {
                y += 1;
            }
            if (dir == 'L') {
                x -= 1;
            }
            if (dir == 'R') {
                x += 1;
            }
            if (x < 0) {
                x = 0;
            }
            if (x > 2) {
                x = 2;
            }
            if (y < 0) {
                y = 0;
            }
            if (y > 2) {
                y = 2;
            }
        }
        code.push(keypad[y][x]);
    }
    console.log(`Code: ${code.join('')}`);
}

module.exports.part_2 = ()=>{
    let x = 0;
    let y = 2;
    const code = [];
    const keypad = [
        '  1  ',
        ' 234 ',
        '56789',
        ' ABC ',
        '  D  ',
    ];

    for (const line of input) {
        for (const dir of line) {
            let ox = 'LR'.includes(dir) ? (dir == 'L' ? -1 : 1) : 0;
            let oy = 'UD'.includes(dir) ? (dir == 'U' ? -1 : 1) : 0;
            
            if ((x + ox) < 0 || (x + ox) >= keypad[0].length) {
                //console.log('overflow on x')
                ox = 0;
            }

            if ((y + oy) < 0 || (y + oy) >= keypad.length) {
                //console.log('overflow on y')
                oy = 0;
            }
            
            if (ox == 0 && oy == 0) {
                //console.log('BORKED')
            }

            if (keypad[y+oy][x+ox] == ' ') {
                ox = 0;
                oy = 0;
            }
            x += ox;
            y += oy;
        }
        console.log('line');
        code.push(keypad[y][x]);
    }
    console.log(`Code: ${code.join('')}`);
    
}