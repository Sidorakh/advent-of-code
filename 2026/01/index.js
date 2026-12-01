const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('\n').map(v=>parseInt(v));

module.exports.part_1 = ()=>{
    const map = new Map()
    for (const num of input) {
        if (!map.has(num)) {
            map.set(num,0)
        }
        map.set(num,map.get(num)+1);
    }
    const entries = [...map.entries()].sort((a,b)=>a[1]-b[1]).reverse();
    console.log(entries.slice(0,3).map(v=>v[0]).reduce((acc,v)=>acc*v));
}

module.exports.part_2 = ()=>{
    const map = new Map()
    for (const num of input) {
        if (!map.has(num)) {
            map.set(num,0)
        }
        map.set(num,map.get(num)+1);
    }
    const entries = [...map.entries()].sort((a,b)=>a[1]-b[1]);
    console.log(entries.slice(0,3).map(v=>v[0]).reduce((acc,v)=>acc*v));
}