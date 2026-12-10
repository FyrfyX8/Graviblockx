import * as Blockly from 'blockly'

const originalInitForBlock = {}

export function overwriteBuildins() {
    // overrite function def blocks to have a hat
    originalInitForBlock['procedures_defnoreturn'] = Blockly.Blocks['procedures_defnoreturn'].init;
    Blockly.Blocks['procedures_defnoreturn'].init = function () {
        originalInitForBlock['procedures_defnoreturn'].call(this)
        this.hat = 'cap'
    };

    originalInitForBlock['procedures_defreturn'] = Blockly.Blocks['procedures_defreturn'].init;
    Blockly.Blocks['procedures_defreturn'].init = function () {
        originalInitForBlock['procedures_defreturn'].call(this)
        this.hat = 'cap'
    };
}