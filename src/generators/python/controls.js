import {pythonGenerator, Order} from 'blockly/python';

pythonGenerator.forBlock['controls_wait_s'] = function (block, generator) {
    const time = pythonGenerator.valueToCode(block, 'TIME', Order.ATOMIC)

    const code = `asyncio.sleep(${time})\n`;

    return code;
}

pythonGenerator.forBlock['controls_wait_min'] = function (block, generator) {
    const time = pythonGenerator.valueToCode(block, 'TIME', Order.ATOMIC)

    const code = `asyncio.sleep(${time} * 60)\n`;

    return code;
}

pythonGenerator.forBlock['controls_wait_h'] = function (block, generator) {
    const time = pythonGenerator.valueToCode(block, 'TIME', Order.ATOMIC)

    const code = `asyncio.sleep(${time} * 3600)\n`;

    return code;
}