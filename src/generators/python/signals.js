import {pythonGenerator, Order} from 'blockly/python';
import {signalBlocks} from "../../blocks/signals";

const DEFAULT_SIGNAL = '(gc.COLOR_RED, gc.STATUS_ALL, gc.STONE_BRIDGE)'

/**
 * splits a signal strings components into three strings if possible.
 *
 * @param signal string of the signals code.
 */
function getSplitSignal(signal) {
    console.log('splittin this: ', signal);

    if (!signal.startsWith('(')) {
        return [signal + '[0]', signal + '[1]', signal + '[2]'];
    }

    let subStringStart = 1;
    let currentPos = 1;

    let parenthesesLevel = 0;
    let index = 0;

    const splitSignal = ['', '', '']

    while (signal) {
        if (currentPos >= signal.length) {
            console.error('signal doesnt match format (any,any,any)')
            break;
        }

        if (signal[currentPos] === '(') {
            parenthesesLevel++
        }
        if (signal[currentPos] === ')') {
            parenthesesLevel--;
        }

        if (parenthesesLevel < 0) {
            splitSignal[index] = signal.substring(subStringStart, currentPos);
            break;
        }

        if (signal[currentPos] === ',' && parenthesesLevel === 0) {
            splitSignal[index] = signal.substring(subStringStart, currentPos);
            index++;
            if (index >= 3) {
                console.error('signal doesnt match format (any,any,any)')
                break;
            }
            currentPos++;
            while (signal[currentPos] === ' ') currentPos++;
            subStringStart = currentPos;
        }
        currentPos++;
    }

    return splitSignal;
}

pythonGenerator.forBlock['signal_send'] = function (block, generator) {
    const signal = generator.valueToCode(block, 'SIGNAL', Order.FUNCTION_CALL) || DEFAULT_SIGNAL;

    const splitSignal = getSplitSignal(signal);

    const code = `await main_bridge.send_signal(${splitSignal[1]}, ${splitSignal[0]})\n`

    return code;
}

pythonGenerator.forBlock['signal_send_full'] = function (block, generator) {
    const signal = generator.valueToCode(block, 'SIGNAL', Order.FUNCTION_CALL) || DEFAULT_SIGNAL;

    const splitSignal = getSplitSignal(signal);


    const code = `await main_bridge.send_signal(${splitSignal[1]}, ${splitSignal[0]}, stone= ${splitSignal[2]})\n`

    return code;
}

pythonGenerator.forBlock['signal_activate_connect_mode'] = function (block, generator) {

    return 'await main_bridge.start_bridge_mode()\n';
}

pythonGenerator.forBlock['signal_deactivate_connect_mode'] = function (block, generator) {

    return 'await main_bridge.stop_bridge_mode()\n';
}

pythonGenerator.forBlock['signal_full_signal'] = function (block, generator) {
    const color = generator.valueToCode(block, 'COLOR', Order.ATOMIC);
    const status = generator.valueToCode(block, 'STATUS', Order.ATOMIC);
    const stone = generator.valueToCode(block, 'STONE', Order.ATOMIC);

    const code = `(${color}, ${status}, ${stone})`;

    return [code, Order.ATOMIC];
}

pythonGenerator.forBlock['signal_receiver_signal'] = function (block, generator) {
    const color = generator.valueToCode(block, 'COLOR', Order.ATOMIC);
    const status = 'gc.STATUS_ALL';
    const stone = generator.valueToCode(block, 'STONE', Order.ATOMIC);

    const code = `(${color}, ${status}, ${stone})`;

    return [code, Order.ATOMIC];
}

pythonGenerator.forBlock['signal_sender_signal'] = function (block, generator) {
    const color = generator.valueToCode(block, 'COLOR', Order.ATOMIC);
    const status = generator.valueToCode(block, 'STATUS', Order.ATOMIC);
    const stone = 'gc.STONE_BRIDGE';

    const code = `(${color}, ${status}, ${stone})`;

    return [code, Order.ATOMIC];
}

pythonGenerator.forBlock['signal_number_color'] =
    pythonGenerator.forBlock['signal_number_color_shadow'] = function (block, generator) {
        const COLOR = {
            RED: 'gc.COLOR_RED',
            GREEN: 'gc.COLOR_GREEN',
            BLUE: 'gc.COLOR_BLUE',
        }

        const code = COLOR[block.getFieldValue('COLOR')];

        return [code, Order.ATOMIC];
    }

pythonGenerator.forBlock['signal_number_status'] =
    pythonGenerator.forBlock['signal_number_status_shadow'] = function (block, generator) {
        const STATUS = {
            ALL: 'gc.STATUS_ALL',
            STARTER: 'gc.STATUS_STARTER',
            SWITCH: 'gc.STATUS_SWITCH',
            CONNECT: 'gc.STATUS_BRIDGE',
            SOUND: 'gc.STATUS_SOUND',
            LEVER: 'gc.STATUS_LEVER',
            CANNON: 'gc.STATUS_CANNON',
        }

        const code = STATUS[block.getFieldValue('STATUS')];

        return [code, Order.ATOMIC];
    }

pythonGenerator.forBlock['signal_number_stone'] =
    pythonGenerator.forBlock['signal_number_stone_shadow'] = function (block, generator) {
        const STONE = {
            TRIGGER: 'gc.STONE_TRIGGER',
            FINISH: 'gc.STONE_FINISH',
            CONTROLLER: 'gc.STONE_CONTROLLER',
            CONNECT: 'gc.STONE_BRIDGE',
            COLOR: 'gc.STONE_COLOR',
            STARTER: 'gc.STONE_STARTER',
            CANNON: 'gc.STONE_CANNON',
        }

        const code = STONE[block.getFieldValue('STONE')];

        return [code, Order.ATOMIC];
    }


pythonGenerator.forBlock['signal_special_color_detector'] = function (block, generator) {
    const MARBLE = {
        RED: '(gc.COLOR_RED, gc.STATUS_ALL, gc.STONE_COLOR)',
        GREEN: '(gc.COLOR_GREEN, gc.STATUS_ALL, gc.STONE_COLOR)',
        BLUE: '(gc.COLOR_BLUE, gc.STATUS_ALL, gc.STONE_COLOR)',
        SILVER: '(gc.COLOR_RED, gc.STATUS_SILVER_COLOR_DETECTOR, gc.STONE_COLOR)',
        GOLD: '(gc.COLOR_RED, gc.STATUS_GOLD_COLOR_DETECTOR, gc.STONE_COLOR)'
    }

    const code = MARBLE[block.getFieldValue('MARBLE')];
    
    return [code, Order.COLLECTION];
}

pythonGenerator.forBlock['signal_special_electric_cannon'] = function (block, generator) {
    const color = generator.valueToCode(block, 'COLOR', Order.COLLECTION);
    
    const ACTION = {
        LOWSHOT: `(${color}, gc.STATUS_CANNON_LOW_SHOT, gc.STONE_BRIDGE)`,
        BUTTONPRESSED: `(${color}, gc.STATUS_BRIDGE, gc.STONE_CANNON)`
    }

    const code = ACTION[block.getFieldValue('ACTION')];

    return [code, Order.COLLECTION];
}

pythonGenerator.forBlock['signal_special_dome_starter'] = function (block, generator) {
    const color = generator.valueToCode(block, 'COLOR', Order.COLLECTION);

    const code = `(${color}, gc.STATUS_STARTER_PRESSED, gc.STONE_STARTER)`;

    return [code, Order.COLLECTION];
}

pythonGenerator.forBlock['signal_color_of_signal'] = function (block, generator) {
    const signal = generator.valueToCode(block, 'SIGNAL', Order.ATOMIC) || DEFAULT_SIGNAL;

    const splitSignal = getSplitSignal(signal);

    return [splitSignal[0], Order.ATOMIC];
}

pythonGenerator.forBlock['signal_status_of_signal'] = function (block, generator) {
    const signal = generator.valueToCode(block, 'SIGNAL', Order.ATOMIC) || DEFAULT_SIGNAL;

    const splitSignal = getSplitSignal(signal);

    return [splitSignal[1], Order.ATOMIC];
}

pythonGenerator.forBlock['signal_stone_of_signal'] = function (block, generator) {
    const signal = generator.valueToCode(block, 'SIGNAL', Order.ATOMIC) || DEFAULT_SIGNAL;

    const splitSignal = getSplitSignal(signal);

    return [splitSignal[2], Order.ATOMIC];
}
