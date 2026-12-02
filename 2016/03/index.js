const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('\n').map(v=>v.split(/\s/).filter(t=>t.trim().length).map(t=>parseInt(t)));

module.exports.part_1 = ()=>{
    let valid = 0;
    for (const tri of input) {
        if (tri[0]+tri[1] > tri[2]) {
            if (tri[1] + tri[2] > tri[0]) {
                if (tri[0] + tri[2] > tri[1]) {
                    valid += 1;
                }
            }
        }
    }
    console.log(`Valid triangles: ${valid}`);
}

module.exports.part_2 = ()=>{
    let valid = 0;
    const cols = [[],[],[]];
    for (const line of input) {
        cols[0].push(line[0])
        cols[1].push(line[1])
        cols[2].push(line[2])
    }
    const triangles = [...cols[0],...cols[1],...cols[2]];

    for (var i=0;i<triangles.length;i+=3) {
        const a = triangles[i];
        const b = triangles[i+1];
        const c = triangles[i+2];
        
        if (a + b > c) {
            if (a+c>b) {
                if (b+c>a) {
                    valid += 1;
                }
            }
        }
    }
    console.log(`Valid triangles: ${valid}`)
}