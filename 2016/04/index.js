const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split('\n').map(v=>{
    const match = v.match(/(?<name>([a-z]+\-?)+)\-(?<number>\d+)\[(?<checksum>[a-z]+)\]/);
    //console.log(match);
    return {
        name: match.groups?.name ?? '',
        number: parseInt(match.groups?.number) ?? NaN,
        checksum: match.groups?.checksum ?? '',
    }
});

module.exports.part_1 = ()=>{
    const sectors = [];
    for (const room of input) {
        /** @type {Map<string,number>} */ 
        const freq = new Map();

        for (const letter of room.name) {
            if (letter == '-') continue;
            freq.set(letter,(freq.get(letter) || 0) + 1)
        }
        let entries = [...freq.entries()].map(v=>({letter: v[0], count: v[1]})).sort((a,b)=>{
            if (a.count != b.count) {
                return a.count - b.count;
            }
            if (a.count ==  b.count) {
                if (a.letter < b.letter) {
                    return 1;
                } else {
                    return -1;
                }
            }
        }).reverse();
        //console.log(entries);
        let checksum = entries.slice(0,5).map(v=>v.letter).join('')
        if (checksum == room.checksum) {
            sectors.push(room.number);
        }
    }

    console.log(`Sum of sectors: ${sectors.reduce((v,acc)=>v+acc)}`);

}

module.exports.part_2 = ()=>{
    const rooms = [];
    for (const room of input) {
        /** @type {Map<string,number>} */ 
        const freq = new Map();

        for (const letter of room.name) {
            if (letter == '-') continue;
            freq.set(letter,(freq.get(letter) || 0) + 1)
        }
        let entries = [...freq.entries()].map(v=>({letter: v[0], count: v[1]})).sort((a,b)=>{
            if (a.count != b.count) {
                return a.count - b.count;
            }
            if (a.count ==  b.count) {
                if (a.letter < b.letter) {
                    return 1;
                } else {
                    return -1;
                }
            }
        }).reverse();
        //console.log(entries);
        let checksum = entries.slice(0,5).map(v=>v.letter).join('')
        if (checksum == room.checksum) {
            rooms.push(room);
        }
    }

    const decrypted = [];
    for (const room of rooms) {
        const name = room.name.split('').map(v=>v == '-' ? ' ' : shift_cipher(v,room.number)).join('');
        decrypted.push(name);
        if (name == 'northpole object storage') {
            console.log(`Sector number: ${room.number}`);
            break;
        }
    }
    
}

function shift_cipher(character,number) {
    return String.fromCharCode((((character.toLowerCase().charCodeAt(0)-97) + number) % 26) + 97);
}