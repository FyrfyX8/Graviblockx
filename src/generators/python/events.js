import {pythonGenerator, Order} from 'blockly/python';
import * as common from "./python";

// scrub changes for Event Blocks
const originalScrub = pythonGenerator.scrub_.bind(pythonGenerator);
pythonGenerator.scrub_ = function (block, code, thisOnly) {
    // disable generation of code for nextConnection of Event Blocks, they handle the code themselves
    if (block.type.startsWith("event")) {
        return code;
    }
    return originalScrub(block, code, thisOnly);
};



pythonGenerator.forBlock['event_on_received_power_signal'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('on_received_power_signal','event_received_power_signal');

    common.insertCode.signalReceived.push(`asyncio.ensure_future(${func_name}(bridge))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),
        generator.INDENT) : generator.INDENT + 'pass';

    const globals = common.getGlobals(block, generator);

    // Generate the function for this block.
    const code = `# runs every time a Power signal is received.
async def ${func_name}(bridge: gb.Bridge):
${globals.length ? generator.INDENT + 'global ' + globals.join(', ') + '\n' : ''}${body}

`;
    (common.codeFor.event_functions[block.type] ??= []).push(code)
    return code;
};

pythonGenerator.forBlock['signal_received_power_signal'] = function (block, generator) {
    return ['received_signal', Order.NONE];
};

pythonGenerator.forBlock['event_on_script_start'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('on_script_start','event_on_script_start');

    common.insertCode.programStart.push(`asyncio.ensure_future(${func_name}(bridge))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),
        generator.INDENT) : generator.INDENT + 'pass';

    const globals = common.getGlobals(block, generator);

    // Generate the function for this block.
    const code = `# runs once the script started.
async def ${func_name}(bridge: gb.Bridge):
${globals.length ? generator.INDENT + 'global ' + globals.join(', ') + '\n' : ''}${body}

`;
    (common.codeFor.event_functions[block.type] ??= []).push(code)
    return code;
};

pythonGenerator.forBlock['event_on_script_end'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('on_script_end','event_on_script_end');

    common.insertCode.programEnd.push(`asyncio.ensure_future(${func_name}(bridge))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),
        generator.INDENT) : generator.INDENT + 'pass';

    const globals = common.getGlobals(block, generator);

    // Generate the function for this block.
    const code = `# runs before the script ends or before GraviHub unloads the Script.
async def ${func_name}(bridge: gb.Bridge):
${globals.length ? generator.INDENT + 'global ' + globals.join(', ') + '\n' : ''}${body}

`;
    (common.codeFor.event_functions[block.type] ??= []).push(code)
    return code;
};

pythonGenerator.forBlock['event_connect_connected'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('connect_connected','event_connect_connected');

    common.insertCode.bridgeConnect.push(`asyncio.ensure_future(${func_name}(bridge))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),
        generator.INDENT) : generator.INDENT + 'pass';

    const globals = common.getGlobals(block, generator);

    // Generate the function for this block.
    const code = `# runs once after the Connect element connected or after GraviHub loads this script
async def ${func_name}(bridge: gb.Bridge):
${globals.length ? generator.INDENT + 'global ' + globals.join(', ') + '\n' : ''}${body}

`;
    (common.codeFor.event_functions[block.type] ??= []).push(code)
    return code;
};

pythonGenerator.forBlock['event_connect_disconnected'] = function (block, generator) {

    const func_name = generator.nameDB_.getDistinctName('connect_disconnected','event_connect_disconnected');

    common.insertCode.bridgeDisconnect.push(`asyncio.ensure_future(${func_name}(bridge))`);

    // Generate the connected statement stack.
    const body = block.getNextBlock() ? generator.prefixLines(generator.blockToCode(block.getNextBlock()),
        generator.INDENT) : generator.INDENT + 'pass';

    const globals = common.getGlobals(block, generator);

    // Generate the function for this block.
    const code = `# runs every time the Connect element disconnects.
async def ${func_name}(bridge: gb.Bridge):
${globals.length ? generator.INDENT + 'global ' + globals.join(', ') + '\n' : ''}${body}

`;
    (common.codeFor.event_functions[block.type] ??= []).push(code)
    return code;
};

pythonGenerator.forBlock['event_schedule_shutdown'] = function (block, generator) {
    return 'script_end.set()'
}