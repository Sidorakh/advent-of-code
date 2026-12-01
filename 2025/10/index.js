const fs = require('fs');
const path = require('path');
const input = fs.readFileSync(path.join(__dirname,'./input.txt'),'utf8');

/**
 * @typedef {Object} Machine
 * @property {string} indicator_lights
 * @property {number[][]} button_schematics
 * @property {number[]} joltage_requirements
 */

module.exports.part_1 = ()=>{
    const lines = input.split('\n');
    const machines = [];
    for (const line of lines) {
        /** @type {Machine} */
        const machine = {
            indicator_lights: [],
            button_schematics: [],
            joltage_requirements: [],
        }
        for (const item of line.split(' ')) {
            if (item.startsWith('[')) {
                // indicator lights
                machine.indicator_lights = [...item.replace('[','').replace(']','')];
            }
            if (item.startsWith('(')) {
                machine.button_schematics.push(item.replace('(','').replace(')','').split(',').map(v=>parseInt(v)))
            }
            if (item.startsWith('{')) {
                machine.joltage_requirements = item.replace('{','').replace('}','').split(',').map(v=>parseInt(v));
            }
        }
        machines.push(machine);
    }

    let total = 0;

    for (const machine of machines) {
        const lights = machine.indicator_lightsmap(v=>'.');
        
    }

}

module.exports.part_2 = ()=>{

}

