import {pythonGenerator, Order} from 'blockly/python';
import * as common from "./python";

pythonGenerator.forBlock['sequence_check'] = function (block, generator) {
    const TYPE = {
        BREAK: true,
        CONTINUE: false,
    };

    const type = TYPE[block.getFieldValue('TYPE')];
    const signal = generator.valueToCode(block, "SIGNAL", Order.ATOMIC) || common.DEFAULT_SIGNAL;
    const statementIf = generator.statementToCode(block, 'IF');
    const statementDo = generator.statementToCode(block, 'DO');
    const statementsElifIf = [null];
    const statementsElifDo = [null];
    let elifCount = 0
    for (let i = 1; block.getInput('IF' + i); i++) {
        statementsElifIf.push(generator.statementToCode(block, 'IF' + i));
        statementsElifDo.push(generator.statementToCode(block, 'DO' + i));
        elifCount++
    }

    let statementElse = '';
    let elseCount = 0
    if (block.getInput('ELSE')) {
        statementElse = generator.statementToCode(block, 'ELSE') || '';
        elseCount++
    }
    const helperVariable = generator.nameDB_.getName('sequence_counter_','sequence_counter_')
    const helperCheckFunction = [
        '# helper function and variable for sequence_check blocks "t" for true, "f" for false and "c" for lambda checks',
        `${helperVariable}: dict[str, int] = {}`,
        `def ${generator.FUNCTION_NAME_PLACEHOLDER_}(signal: tuple[int, int, int], checks: list, counter_id: str, do_break = False) -> bool:`,
        `  if ${helperVariable}.get(counter_id, None) is None:`,
        `    ${helperVariable}[counter_id] = 0`,
        '  else:',
        `    ${helperVariable}[counter_id] += 1`,
        '  check_result = False',
        `  current = checks[${helperVariable}[counter_id]]`,
        '  match current[0]:',
        '    case "t":',
        '      check_result = signal == current[1]',
        '    case "f":',
        '      check_result = not signal == current[1]',
        '    case "c":',
        '      check_result = current[1](signal)',
        `  if (not check_result and do_break) or ${helperVariable}[counter_id] == len(checks) - 1:`,
        `    ${helperVariable}[counter_id] = -1`,
        '    return check_result',
        '  elif not check_result:',
        `    ${helperVariable}[counter_id] -= 1`,
        '    return check_result',
        '  return False',
    ]

    const helperCheckFunctionName = generator.provideFunction_('sequence_check', helperCheckFunction)

    const sequenceIf = `if ${helperCheckFunctionName}(${signal}, [
${statementIf}], "${generator.nameDB_.getDistinctName(block.id, 'counter_id')}"${type ? ', True' : ''}):
${statementDo}
`;

    let sequenceElif = '';
    for (let i = 1; i <= elifCount; i++) {
        sequenceElif += `else if ${helperCheckFunctionName}(${signal}, [
${statementsElifIf[i]}], "${generator.nameDB_.getDistinctName(block.id, 'counter_id')}"${type ? ', True' : ''}):
${statementsElifDo[i]}
`;
    }

    let sequenceElse = '';
    if (elseCount > 0) {
        sequenceElse = `else:
${statementElse}
`;
    }

    return sequenceIf + sequenceElif + sequenceElse;
}

pythonGenerator.forBlock['sequence_this'] = function (block, generator) {
    const signal = generator.valueToCode(block, "SIGNAL", Order.ATOMIC);
    const code = `["t", ${signal}],\n`

    return code;
}

pythonGenerator.forBlock['sequence_not'] = function (block, generator) {
    const signal = generator.valueToCode(block, "SIGNAL", Order.ATOMIC);
    const code = `["f", ${signal}],\n`

    return code;
}

pythonGenerator.forBlock['sequence_if_true'] = function (block, generator) {
    const lambda = generator.valueToCode(block, "LAMBDA", Order.ATOMIC);
    const code = `["c", lambda s: ${lambda}],\n`

    return code;
}

pythonGenerator.forBlock['sequence_signal'] = function (block, generator) {
    return ['s', Order.NONE];
}

pythonGenerator.forBlock['sequence_stop_and_wait'] = function (block, generator) {
    const signal = generator.valueToCode(block, "SIGNAL", Order.ATOMIC) || common.DEFAULT_SIGNAL;

    const helperVariable = generator.nameDB_.getName('sequence_stop_events_','sequence_stop_events_');

    const helperLockFunction = [
        '# helper functions and variables for sequence_stop_and_wait blocks',
        `${helperVariable}: list[tuple[tuple[int, int, int], asyncio.Event]] = []`,
        `def ${generator.FUNCTION_NAME_PLACEHOLDER_}(request_signal: tuple[int, int, int]) -> asyncio.Event:`,
        '  block_event = asyncio.Event()',
        `  ${helperVariable}.append((request_signal, block_event))`,
        '  return block_event',
        ];

    const helperReleaseFunction = [
        `def ${generator.FUNCTION_NAME_PLACEHOLDER_}(signal) -> None:`,
        `  sequence_blocks_copy = ${helperVariable}.copy()`,
        '  for block in sequence_blocks_copy:',
        '  if block[0] == signal:',
        '    block[1].set()',
        `    ${helperVariable}.remove(block)`,
    ];

    const helperLockFunctionName = generator.provideFunction_('sequence_stop_lock', helperLockFunction);
    const helperReleaseFunctionName = generator.provideFunction_('sequence_stop_release', helperReleaseFunction);

    const helperReleaseFunctionCall = `${helperReleaseFunctionName}(received_signal)\n`;

    common.helperCalls.signalReceived.add(helperReleaseFunctionCall);

    const code = `await ${helperLockFunctionName}(${signal}).wait()`

    return code;
}

function provideHelperLockFunctionName_(generator) {
    const helperVariable = generator.nameDB_.getName('sequence_locks_', 'sequence_locks_');

    const helperLockFunction = [
        '# helper function and variable for blocks that use locks',
        `${helperVariable}: dict[str, asyncio.Lock] = {}`,
        `def ${generator.FUNCTION_NAME_PLACEHOLDER_}(block_id: str) -> asyncio.Lock:`,
        `  if ${helperVariable}.get(block_id, None) is None:`,
        `    ${helperVariable}[block_id] = asyncio.Lock()`,
        `  return ${helperVariable}[block_id]`,
    ];

    return generator.provideFunction_('get_sequence_lock', helperLockFunction);
}

pythonGenerator.forBlock['sequence_with_lock'] = function (block, generator) {
    const body = generator.statementToCode(block, 'CODE')

    const helperLockFunctionName = provideHelperLockFunctionName_(generator);

    const code = `if await ${helperLockFunctionName}("${block.id}").acquire():
${body}
${helperLockFunctionName}(${block.id}).release()
    `

    return code;
}

pythonGenerator.forBlock['sequence_acquire_lock'] = function (block, generator) {
    const id = generator.valueToCode(block, 'ID', Order.STRING_CONVERSION)

    const helperLockFunctionName = provideHelperLockFunctionName_(generator);

    const code = `await ${helperLockFunctionName}("${id}").acquire()`

    return code;
}

pythonGenerator.forBlock['sequence_release_lock'] = function (block, generator) {
    const id = generator.valueToCode(block, 'ID', Order.STRING_CONVERSION)

    const helperLockFunctionName = provideHelperLockFunctionName_(generator);

    const code = `${helperLockFunctionName}("${id}").release()`

    return code;
}

pythonGenerator.forBlock['sequence_is_lock_locked'] = function (block, generator) {
    const id = generator.valueToCode(block, 'ID', Order.STRING_CONVERSION)

    const helperLockFunctionName = provideHelperLockFunctionName_(generator);

    const code = `${helperLockFunctionName}("${id}").locked()`

    return [code, Order.ATOMIC];
}
