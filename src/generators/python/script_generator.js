import {pythonGenerator} from 'blockly/python';
import * as common from "./python";

const indent = pythonGenerator.INDENT;

export function generate_script(workspace) {

    common.resetVariables()

    // catch all definitions before finish deletes them.
    let generatorDefinitions;
    const originalFinish = pythonGenerator.finish.bind(pythonGenerator);

    pythonGenerator.finish = function (code) {
        generatorDefinitions = Object.entries(this.definitions_);

        return originalFinish(code);
    }

    // scrub changes for specific Blocks
    const originalScrub = pythonGenerator.scrub_.bind(pythonGenerator);
    pythonGenerator.scrub_ = function (block, code, thisOnly) {
        // add await keyword before function call
        if (block.type.startsWith("procedures_call")) {
            if (!code.trimStart().startsWith('await ')) {
                code = 'await ' + code;
            }
        }
        return originalScrub(block, code, thisOnly);
    };

    //generate code for blocks, but don't save it
    pythonGenerator.workspaceToCode(workspace)

    common.injectCode(workspace)
    
    const code_user_imports = generatorDefinitions
        .filter(([key]) => key.startsWith('import'))
        .map(([, value]) => value)
        .join('\n');


    // get user variables
    const code_user_variables = generatorDefinitions
        .filter(([key]) => key.startsWith('variables'))
        .map(([, value]) => value)
        .join('\n');

    // get user functions
    const code_user_functions = generatorDefinitions
        .filter(([key]) => key.startsWith('%'))
        // add async keyword before function definition
        .map(([, value]) => value.replace('\ndef ', '\nasync def '))
        .join('\n');

    const code_event_functions = common.buildCodeFor(common.codeFor.event_functions)

    const code_dev_definitions = generatorDefinitions
        .filter(([key]) =>
            !key.startsWith('import') &&
            !key.startsWith('variables') &&
            !key.startsWith('%')
        )
        .map(([, value]) => value)
        .join('\n\n');

    // script slit in each function
    const code_header = `# this script has been build using Graviblockx
# you can find Graviblockx under https://fyrfyx8.github.io/Graviblockx/
`
    // import statements
    const code_imports = `import asyncio
import logging

import gravitraxconnect.gravitrax_bridge as gb
import gravitraxconnect.gravitrax_constants as gc
${common.insertCode.customImport.length > 0 ? '\n' + common.insertCode.customImport.join('\n') : ''}
`
    // variables the script used by default
    const code_program_variables = `logger : logging.Logger = gb.logger
main_bridge: gb.Bridge = gb.Bridge()
script_end: asyncio.Event = asyncio.Event()
received_signal: tuple[int, int, int] = (gc.COLOR_RED,gc.STATUS_BRIDGE,gc.STONE_BRIDGE)
${common.insertCode.variableDeclaration.length > 0 ? common.insertCode.variableDeclaration.join('\n') : ''}

`

    let globals = common.globalsInject.bridgeDisconnect
    // callback function for connect disconnect events
    const code_async_disconnect_cb = `def disconnect_callback(bridge, **kwargs) -> None:
    async def async_inner_func(bridge, **kwargs) -> None:
${globals.length ? indent + 'global ' + globals.join(', ') + '\n' : ''}${common.insertCode.bridgeDisconnect
        .length > 0 ? pythonGenerator.prefixLines(
            common.insertCode.bridgeDisconnect.join('\n'),
        indent.repeat(2)) : indent.repeat(2) + 'pass'}
    asyncio.run(async_inner_func(bridge, **kwargs))

`

    globals = common.globalsInject.signalReceived
    console.log(globals)
    // callback function for Power signals
    const code_async_notification_cb =  `async def notification_callback(bridge: gb.Bridge, **signal) -> None:
${globals.length ? indent + 'global received_signal, ' + globals.join(', ') : indent + 'global received_signal'}
    if not signal.get("Header") == gc.MSG_DEFAULT_HEADER:
        return
    received_signal = tuple[int, int, int]((
        signal.get("Color"),
        signal.get("Status"),
        signal.get("Stone")))
${common.helperCalls.signalReceived.size > 0 ? '\n' + pythonGenerator.prefixLines(common.helperCalls.signalReceived
        .values().toArray().join('\n'), indent) : ''}${common.insertCode.signalReceived.length > 0 ? 
        '\n' + pythonGenerator.prefixLines(common.insertCode.signalReceived.join('\n'),
        indent) + '\n' : ''}
`

    globals = common.globalsInject.bridgeConnect
    // function call after connect connected to script
    const code_async_setup = `async def setup(bridge: gb.Bridge, **kwargs) -> None:
${globals.length ? indent + 'global main_bridge, ' + globals.join(', ') : indent + 'global main_bridge'}
    # this is used to replace the main_bridge if run by the GraviHub
    if bridge != main_bridge:
        main_bridge = bridge
${common.insertCode.bridgeConnect.length > 0 ? pythonGenerator.prefixLines(
        common.insertCode.bridgeConnect.join('\n'),
        indent) : indent + ''}
`

    globals = common.globalsInject.programEnd
    // function call before script stops running
    const code_async_shutdown = `async def shutdown(bridge: gb.Bridge, **kwargs) -> None:
${globals.length ? indent + 'global ' + globals.join(', ') + '\n' : ''}${common.insertCode.programEnd
        .length > 0 ? pythonGenerator.prefixLines(common.insertCode.programEnd.join('\n'), indent) : 
        indent + 'pass'}
        
`

    globals = common.globalsInject.programStart
    // startup and connecting logic to the bridge
    const code_async_main = `async def main() -> None:${globals.length ? '\n' + indent + 'global ' + 
        globals.join(', '): ''}${common.insertCode.programStart.length > 0 ? '\n' + 
        pythonGenerator.prefixLines(common.insertCode.programStart.join('\n'),
        indent) : ''}
    try:
        logger.info("Connecting to GraviTrax Connect.")
        if not await main_bridge.connect(timeout=20, dc_callback=disconnect_callback):
            logger.error("Connecting timeout, Connect Element not found.")
            return
        logger.info(f"Connected to Connect with MAC: {main_bridge.get_address()}.")
    
        logger.info("Running setup.")
        await setup(main_bridge)
        logger.info("Setup complete.")
    
        if not await main_bridge.notification_enable(notification_callback):
            logger.warning("Failed to enable notification, wont reply to incoming Power signals.")
    
        await script_end.wait()
        await end(main_bridge)
    finally:
        await end(main_bridge)

`

    // end of script, disconnects from bridge
    const code_end = `async def end(bridge: gb.Bridge, **kwargs) -> None:
    logger.info("Running shutdown.")
    await shutdown(main_bridge)
    logger.info("Shutdown complete.")
    logger.info("disconnecting from GraviTrax Connect.")
    await main_bridge.disconnect()
    logger.info("Disconnected from GraviTrax Connect, Goodbye.")

`

    // start of script, used so these scripts can be run directly
    const code_start = `if __name__ == "__main__":
    try:
        logger.disabled = False
        asyncio.run(main())
    except KeyboardInterrupt:
        logger.warning("Interrupted by user.")`

    return code_header +
        code_imports +
        (code_user_imports ? code_user_imports + '\n\n' : '') +
        code_program_variables +
        (code_user_variables ? code_user_variables + '\n\n' : '') +
        (code_dev_definitions ? code_dev_definitions + '\n\n' : '') +
        (code_user_functions ? code_user_functions + '\n' : '') +
        code_event_functions +
        code_async_disconnect_cb +
        code_async_notification_cb +
        code_async_setup +
        code_async_shutdown +
        code_async_main +
        code_end +
        code_start;
}