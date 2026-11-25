import * as Blockly from 'blockly'

export function overwriteBuildins() {
    // overrite function def blocks to have a hat
    let originalInit = Blockly.Blocks['procedures_defnoreturn'].init;
    Blockly.Blocks['procedures_defnoreturn'].init = function () {
        originalInit.call(this);
        this.hat = 'cap'
    };

    originalInit = Blockly.Blocks['procedures_defreturn'].init;
    Blockly.Blocks['procedures_defreturn'].init = function () {
        originalInit.call(this);
        this.hat = 'cap'
    };
}