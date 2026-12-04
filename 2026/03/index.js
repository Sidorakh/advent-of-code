const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('\n');
const Grid = require('../../utils/grid');

module.exports.part_1 = ()=>{
    const grid = new Grid(input);
    let squares = 0;
    for (let x=0;x<grid.width();x++) {
        for (let y=0;y<grid.height();y++) {
            if (grid.get(x,y) == '#') {
                for (let i=1;i<grid.width();i++) {
                    if (x+i >= grid.width() || y+i>=grid.height()) {
                        continue;
                    }
                    if (grid.get(x+i,y) == '#' && grid.get(x,y+i) == '#' && grid.get(x+i,y+i)=='#') {
                        squares += 1;
                    }
                    
                }
            }
        }
    }
    console.log(`Squares: ${squares}`)
}

module.exports.part_2 = ()=>{
    
}