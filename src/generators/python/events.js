import {pythonGenerator, Order} from 'blockly/python';
import {insertCode} from "./python";

pythonGenerator.forBlock['event_on_received_power_signal'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('on_received_power_signal','event_received_power_signal');

    insertCode["on_signal_received"].push(`asyncio.ensure_future(${func_name}(bridge, received))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),'    ') : '     pass';

    // Generate the function call for this block.
    const code = `# runs every time a Power signal is received.
async def ${func_name}(bridge: gc.Bridge):
${body}

`;
    return code;
};