const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split(', ').map(v=>({direction: v[0], steps: parseInt(v.slice(1))}));

module.exports.part_1 = ()=>{
    let x = 0;
    let y = 0;
    let direction = 0;
    let dirs = ['N','E','S','W']
    for (const step of input) {
        direction += step.direction == 'R' ? 1 : -1;
        direction = (direction+dirs.length) % dirs.length;
        if (dirs[direction] == 'N') {
            y -= step.steps;
        } else if (dirs[direction] == 'S') {
            y += step.steps;
        } else if (dirs[direction] == 'E') {
            x += step.steps;
        } else if (dirs[direction] == 'W') {
            x -= step.steps;
        }
    }
    console.log(`Point: ${x},${y}\nDistance: ${Math.abs(x)+Math.abs(y)}`);
}

module.exports.part_2 = ()=>{
    let history = [];
    let x = 0;
    let y = 0;
    let direction = 0;
    let dirs = ['N','E','S','W']
    for (const step of input) {
        if (!'LR'.includes(step.direction)) {
            console.log('HUH?!');
            return;
        }
        direction += step.direction == 'R' ? 1 : -1;
        direction = (direction+dirs.length) % dirs.length;
        let found = false;
        for (let i=0;i<step.steps;i++) {
            if (dirs[direction] == 'N') {
                y -= 1;
            } else if (dirs[direction] == 'S') {
                y += 1;
            } else if (dirs[direction] == 'E') {
                x += 1;
            } else if (dirs[direction] == 'W') {
                x -= 1;
            }
            const pos = `${x},${y}`;
            if (history.includes(pos)) {
                history.push(pos);
                console.log(`Overlap found`)
                found = true;
                break;
            }
            history.push(pos);
        }
        if (found == true) {
            break;
        }
    }
    console.log(`Point: ${x},${y}\nDistance: ${Math.abs(x)+Math.abs(y)}`);
}