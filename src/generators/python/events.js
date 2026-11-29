import {pythonGenerator, Order} from 'blockly/python';
import {insertCode} from "./python";

pythonGenerator.forBlock['event_on_received_power_signal'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('on_received_power_signal','event_received_power_signal');

    insertCode.on_signal_received.push(`asyncio.ensure_future(${func_name}(bridge, received))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),'    ') : '     pass';

    // Generate the function call for this block.
    const code = `# runs every time a Power signal is received.
async def ${func_name}(bridge: gc.Bridge):
${body}

`;
    return code;
};

pythonGenerator.forBlock['signal_received_power_signal'] = function (block, generator) {
    return ['received_signal', Order.ATOMIC]
}

pythonGenerator.forBlock['event_on_script_start'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('on_script_start','event_on_script_start');

    insertCode.on_program_start.push(`asyncio.ensure_future(${func_name}(bridge, received))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),'    ') : '     pass';

    // Generate the function call for this block.
    const code = `# runs once when the script has been started.
async def ${func_name}(bridge: gc.Bridge):
${body}

`;
    return code;
};

pythonGenerator.forBlock['event_on_script_end'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('on_script_end','event_on_script_end');

    insertCode.on_program_shutdown.push(`asyncio.ensure_future(${func_name}(bridge, received))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),'    ') : '     pass';

    // Generate the function call for this block.
    const code = `# runs once before the script ends.
async def ${func_name}(bridge: gc.Bridge):
${body}

`;
    return code;
};

pythonGenerator.forBlock['event_connect_connected'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('connect_connected','event_connect_connected');

    insertCode.on_bridge_connected.push(`asyncio.ensure_future(${func_name}(bridge, received))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),'    ') : '     pass';

    // Generate the function call for this block.
    const code = `# runs when a bridge gets connected.
async def ${func_name}(bridge: gc.Bridge):
${body}

`;
    return code;
};

pythonGenerator.forBlock['event_connect_disconnected'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('connect_disconnected','event_connect_disconnected');

    insertCode.on_bridge_connected.push(`asyncio.ensure_future(${func_name}(bridge, received))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),'    ') : '     pass';

    // Generate the function call for this block.
    const code = `# runs when a bridge gets connected.
async def ${func_name}(bridge: gc.Bridge):
${body}

`;
    return code;
};