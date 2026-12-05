const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8').split(' ');

/** 
 * @typedef Button
 * @property {'append'|'multiply'|'divide'|'change'|'octal'|'backspace'} function 
 * @property {number} value
 * @property {number} from
 * @property {string} text
 */


function parse_input(/** @type {string[]} */ input) {
    /** @type {Button[]} */
    const buttons = [];

    for (let button of input) {
        // carve out the button function
        button = button.slice(1,-1);

        // find function

        if (button.length == 1) {
            // append
            buttons.push({
                function: 'append',
                value: parseInt(button),
                from: 0,
                text: `[${button}]`
            });
        } else if (button.startsWith('*')) {
            buttons.push({
                function: 'multiply',
                value: parseInt(button.slice(1)),
                from: 0,
                text: `[${button}]`
            });
        } else if (button.startsWith('/')) {
            buttons.push({
                function: 'divide',
                value: parseInt(button.slice(1)),
                from: 0,
                text: `[${button}]`
            });
        } else if (button.includes('->')) {
            buttons.push({
                function: 'change',
                value: button.split('->')[1],
                from: button.split('->')[0],
                text: `[${button}]`
            });
        } else if (button == 'oct') {
            buttons.push({
                function: 'octal',
                value: 0,
                from: 0,
                text: `[${button}]`
            });
        } else if (button=='bksp') {
            buttons.push({
                function: 'backspace',
                value: 0,
                from: 0,
                text: `[${button}]`
            });
        }
    }
    return buttons;
}


function apply_button(/** @type {string}*/ string,/** @type {Button} */ button) {
    if (button.function == 'append') {
        if (parseInt(string) == 0) {
            return `${button.value}`;
        }
        return `${string}${button.value}`;
    } else if (button.function == 'multiply') {
        return `${parseInt(string) * button.value}`;
    } else if (button.function == 'divide') {
        return `${Math.floor(parseInt(string) / button.value)}`;
    } else if (button.function == 'change') {
        return `${string.replaceAll(button.from,button.value)}`;
    } else if (button.function == 'octal') {
        return parseInt(string).toString(8);
    } else { // last is backspace
        if (string.length > 1) {
            return string.slice(0,-1);
        }
        return '0';
    }
}

function apply_button_limited(/** @type {string}*/ string,/** @type {Button} */ button) {
    let value = string;
    if (button.function == 'append') {
        if (string == '0') {
            value = `${button.value}`
        } else {
            value = `${string}${button.value}`;
        }
    } else if (button.function == 'multiply') {
        vbalue = `${parseInt(string) * button.value}`;
    } else if (button.function == 'divide') {
        value = `${Math.floor(parseInt(string) / button.value)}`;
    } else if (button.function == 'change') {
        value = `${string.replaceAll(button.from,button.value)}`;
    } else if (button.function == 'octal') {
        value = parseInt(string).toString(8);
    } else { // last is backspace
        if (string.length > 1) {
            value = string.slice(0,-1);
        } else {
            value = '0';
        }
    }
    return value;
}

function iterate_part2(/** @type {string} */ input, /** @type {Button[]} */ buttons, /** @type {Set<number>} */ numbers) {
    for (const button of buttons) {
        const output = apply_button(input,button);
        if (parseInt(output) < 10000 && !numbers.has(parseInt(output))) {
            numbers.add(parseInt(output));
            iterate_part2(output,buttons,numbers);
        }
    }
}

module.exports.part_1 = ()=>{
    const numbers = new Map();
    const buttons = parse_input(input);
    for (let i=0;i<buttons.length;i++) {
        for (let j=0;j<buttons.length;j++) {
            for (let k=0;k<buttons.length;k++) {
                let input = '0';
                input = apply_button(input,buttons[i]);
                input = apply_button(input,buttons[j]);
                input = apply_button(input,buttons[k]);
                if (!numbers.has(parseInt(input))) {
                    numbers.set(parseInt(input),`${buttons[i].text} ${buttons[j].text} ${buttons[k].text}`);
                }
            }
        }
    }

    console.log(`${numbers.size} numbers found, total of ${[...numbers.keys()].map(v=>parseInt(v)).reduce((acc,v)=>acc+v)}`);
    //console.log([...numbers.entries()].map(v=>`${v[0]}: ${v[1]}`).join('\n'));
}

module.exports.part_2 = ()=>{
    const numbers = new Set();
    const buttons = parse_input(input);
    iterate_part2('0',buttons,numbers);
    

    console.log(`${numbers.size} numbers found, total of ${[...numbers.keys()].map(v=>parseInt(v)).reduce((acc,v)=>acc+v)}`);
}