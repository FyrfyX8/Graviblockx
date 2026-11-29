import {insertCode} from "./python";
import {pythonGenerator} from 'blockly/python';

export const generate_script = (workspace) => {

    // reset of the insertCode dictionary, used to insert code at specific points of the scripta structure
    for (const value of Object.values(insertCode)) {
        value.length = 0;
    }

    // scrub changes for specific Blocks
    const originalScrub = pythonGenerator.scrub_.bind(pythonGenerator);
    pythonGenerator.scrub_ = function (block, code, thisOnly) {
        // disable generation of code for nextConnection of Event Blocks, they handle the code themselves
        if (block.type.startsWith("event")) {
            return code;
        }

        // add await keyword before function call
        if (block.type.startsWith("procedures_call")) {
            if (!code.trimStart().startsWith('await ')) {
                code = 'await ' + code;
            }
        }
        return originalScrub(block, code, thisOnly);
    };

    // initiate workspace
    pythonGenerator.init(workspace)

    // generate function definitions
    workspace.getAllBlocks(false)
        .filter(block => block.type.startsWith("procedures_def")).map(block =>
        pythonGenerator.blockToCode(block)
    );

    // generate code of event blocks
    const code_event_functions = workspace
        .getAllBlocks(false)
        .filter(block => block.type.startsWith("event")).map(block =>
            pythonGenerator.blockToCode(block)
        ).join("");

    const entrGeneratorDefinitions = Object.entries(pythonGenerator.definitions_);
    const generatorDefinitions = pythonGenerator.definitions_;


    const code_user_imports = entrGeneratorDefinitions
        .filter(([key]) => key.startsWith('import'))
        .map(([, value]) => value)
        .join('\n');


    // get user variables
    const code_user_variables = entrGeneratorDefinitions
        .filter(([key]) => key.startsWith('variables'))
        .map(([, value]) => value)
        .join('\n');

    // get user functions
    const code_user_functions = entrGeneratorDefinitions
        .filter(([key]) => key.startsWith('%'))
        // add async keyword before function definition
        .map(([, value]) => value.replace('\ndef ', '\nasync def '))
        .join('\n');

    const code_dev_definitions = entrGeneratorDefinitions
        .filter(([key]) =>
            !key.startsWith('import') &&
            !key.startsWith('variables') &&
            !key.startsWith('%')
        )
        .map(([, value]) => value)
        .join('\n');

    // script slit in each function
    const code_header = `# this script has been build using Graviblockx
# you can find Graviblockx under...
`
    // import statements
    const code_imports = `import asyncio
import logging

import gravitraxconnect.gravitrax_bridge as gb
import gravitraxconnect.gravitrax_constants as gc
  
`
    // variables the script used by default
    const code_program_variables = `logger : logging.Logger = gb.logger
main_bridge : gb.Bridge = gb.Bridge()
script_end : asyncio.Event = asyncio.Event()
received_signal: tuple[int, int, int] = (gc.COLOR_RED,gc.STATUS_BRIDGE,gc.STONE_BRIDGE)

`
    // callback function for connect disconnect events
    const code_async_disconnect_cb = `async def disconnect_callback(bridge, **kwargs) -> None:${insertCode.on_bridge_disconnect.length > 0 ? '\n   ' + insertCode["on_bridge_disconnect"].join("\n   ") : ''}
    script_end.set()

`
    // callback function for Power signals
    const code_async_notification_cb =  `async def notification_callback(bridge: gb.Bridge, **signal) -> None:
    global received_signal
    if not signal.get("Header") == gc.MSG_DEFAULT_HEADER:
        return
    received_signal = tuple[int, int, int]((
        signal.get("Color"),
        signal.get("Status"),
        signal.get("Stone")))${insertCode.on_signal_received.length > 0 ? '\n   ' + insertCode.on_signal_received.join("\n   ") : ''}

`
    // function call after connect connected to script
    const code_async_setup = `async def setup(bridge: gb.Bridge, **kwargs) -> None:
${insertCode.on_bridge_connected.length > 0 ? '   ' + insertCode.on_bridge_connected.join("\n   ") : '    pass'}

`
    // function call before script stops running
    const code_async_shutdown = `async def shutdown(bridge: gb.Bridge, **kwargs) -> None:
${insertCode.on_program_shutdown.length > 0 ? '   ' + insertCode.on_program_shutdown.join("\n   ") : '    pass'}

`
    // startup and connecting logic to the bridge
    const code_async_main = `async def main() -> None:${insertCode.on_program_start.length > 0 ? '\n   ' + insertCode.on_program_start.join("\n   ") : ''}
    logger.info("Connecting to GraviTrax Connect.")
    if not await main_bridge.connect(timeout=20, dc_callback=disconnect_callback):
        logger.error("Connecting timeout, Connect Element not found.")
        return
    logger.info(f"Connected to Connect with MAC: {main_bridge.get_address()}.")

    logger.info("Running setup.")
    await setup(bridge=main_bridge)
    logger.info("Setup complete.")

    if not await main_bridge.notification_enable(notification_callback):
        logger.warning("Failed to enable notification, wont reply to incoming Power signals.")

    await script_end.wait()
    await shutdown()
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
        code_event_functions +
        (code_user_functions ? code_user_functions + '\n' : '') +
        code_async_disconnect_cb +
        code_async_notification_cb +
        code_async_setup +
        code_async_shutdown +
        code_async_main +
        code_start;

}