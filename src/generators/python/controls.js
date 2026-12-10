import {pythonGenerator, Order} from 'blockly/python';

pythonGenerator.forBlock['controls_match'] = function (block, generator) {
    const match = generator.valueToCode(block, 'MATCH', Order.NONE) || 'None';
    const valuesCase = [null]
    const valuesIf = [null]
    const statementsCase = [null]
    let caseCount = 0;
    for (let i = 1; block.getInput('CASE' + i); i++) {
        valuesCase.push(generator.valueToCode(block, 'CASE' + i, Order.NONE) || '_');
        statementsCase.push(generator.statementToCode(block, 'DO' + i) || generator.INDENT + 'pass');
        if (block.getInput('IF' + i)) {
            valuesIf.push(generator.valueToCode(block, 'IF' + i, Order.NONE) || 'False');
        } else {
            valuesIf.push(null)
        }
        caseCount++
    }

    let statementDefault = '';
    let defaultCount = 0;
    if (block.getInput('DEFAULT')) {
        statementDefault = generator.statementToCode(block, 'DEFAULT') || generator.INDENT + 'pass';
        defaultCount++
    }

    let code = `match ${match}:\n`

    for (let i = 1; i <= caseCount; i++) {
        code += generator.INDENT + `case ${valuesCase[i]}${valuesIf[i] ? ' if ' + valuesIf[i] : ''}:
${generator.prefixLines(statementsCase[i], generator.INDENT)}
`
    }

    if (defaultCount > 0) {
        code += generator.INDENT + `case _:
${generator.prefixLines(statementDefault, generator.INDENT)}
`
    }

    if (caseCount === 0 && defaultCount === 0) {
        code += generator.INDENT + 'case _:\n' + generator.INDENT.repeat(2) + 'pass\n'
    }

    return code;
}

pythonGenerator.forBlock['controls_wait_s'] = function (block, generator) {
    const time = pythonGenerator.valueToCode(block, 'TIME', Order.ATOMIC)

    const code = `await asyncio.sleep(${time})\n`;

    return code;
}

pythonGenerator.forBlock['controls_wait_min'] = function (block, generator) {
    const time = pythonGenerator.valueToCode(block, 'TIME', Order.ATOMIC)

    const code = `await asyncio.sleep(${time} * 60)\n`;

    return code;
}

pythonGenerator.forBlock['controls_wait_h'] = function (block, generator) {
    const time = pythonGenerator.valueToCode(block, 'TIME', Order.ATOMIC)

    const code = `await asyncio.sleep(${time} * 3600)\n`;

    return code;
}