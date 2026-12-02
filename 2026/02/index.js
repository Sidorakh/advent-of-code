const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('');

module.exports.part_1 = ()=>{
    const waypoints = 'roygbv';
    let position = 0;
    for (const step of input) {
        do {
            position += 1;
        } while (waypoints[position % waypoints.length] != step);
    }
    console.log(`Distance: ${position}`)
}

module.exports.part_2 = ()=>{
    const waypoints = 'roygbv';
    /** @type {Map<string,number>} */
    const map = new Map();

    for (const step of input) {
        map.set(step,(map.get(step) || 0) + 1);
    }
    //console.log([...map.entries()]);
    
    let position = 0; 
    for (const key of [...waypoints,'r'].slice(1).reverse()) {
        if (map.has(key) ) {
            for (let i=0;i<map.get(key);i++) {
                do {
                    position += 1;
                } while (waypoints[position % waypoints.length] != key);
            }
        }
    }

    console.log(`Distance: ${position}`)
    
}