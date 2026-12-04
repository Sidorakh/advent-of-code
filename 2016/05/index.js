const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8');
const crypto = require('crypto');

module.exports.part_1 = ()=>{
    let password = '';
    let index = 0;
    while (password.length < 8) {
        const hash = crypto.hash('md5',`${input}${index}`)
        if (hash.startsWith('00000')) {
            password += hash[5];
            console.log(`Password is at ${password.length} character${password.length == 1 ? '' : 's'}`)
        }
        index+=1;
    }
    console.log(`Password: ${password}`)
}

module.exports.part_2 = ()=>{
    let password = Array.from({length:8}).fill('');
    let found_characters = 0;
    let index = 0;
    while (found_characters < 8) {
        const hash = crypto.hash('md5',`${input}${index}`)
        if (hash.startsWith('00000')) {
            const pos = hash[5];
            const char = hash[6];
            if ('01234567'.includes(pos)) {
                const num = parseInt(pos);
                if (password[num] == '') {
                    password[num] = char;
                    found_characters += 1;
                    console.log(`Found ${found_characters} characters: ${password.map(v=> v == '' ? '_' : v ).join(' ')}`)
                }
            }
        }
        index+=1;
    }
    console.log(`Password: ${password.join('')}`)
}