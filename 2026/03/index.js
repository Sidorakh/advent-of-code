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
    console.log(`Squares: ${squares}`);
}

module.exports.part_2 = ()=>{
    const grid = new Grid(input);
    const trees = [];
    for (let y=0;y<grid.height();y++) {
        for (let x=0;x<grid.width();x++) {
            if (grid.get(x,y) == '#') {
                trees.push({x,y});
            }
        }
    }
    
    let squares = 0;
    for (let i = 0; i < trees.length; i++) {
        for (let j = i + 1; j < trees.length; j++) {
            if (trees[j].x > trees[i].x) {
                continue;
            }
            const cx = (trees[i].x + trees[j].x) / 2;
            const cy = (trees[i].y + trees[j].y) / 2;
            const dx = trees[i].x - cx;
            const dy = trees[i].y - cy;


            const px1 = cx + dy;
            const py1 = cy - dx;
            if (px1 % 1 != 0 || py1 % 1 != 0) {
                continue;
            }
            const c1_valid = grid.get(px1,py1) == '#';

            const px2 = cx - dy;
            const py2 = cy + dx;
            if (px2 % 1 != 0 || py2 % 1 != 0) {
                continue;
            }
            const c2_valid = grid.get(px2,py2) == '#';
            
            if (c1_valid && c2_valid) {
                squares += 1;
            }

        }
    }
    console.log(`Squares: ${squares}`)
}
