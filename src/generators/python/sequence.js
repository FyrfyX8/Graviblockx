import {pythonGenerator, Order} from 'blockly/python';
import {insertCode} from "./python";

pythonGenerator.forBlock['sequence_check'] = function (block, generator) {
    const TYPE = {
        BREAK: true,
        CONTINUE: false,
    };

    const type = TYPE[block.getFieldValue('TYPE')];
    const signal = generator.valueToCode(block, "SIGNAL", Order.ATOMIC);
    const statement_if = generator.statementToCode(block, 'IF');
    const statement_do = generator.statementToCode(block, 'DO');
    const statements_elif_if = [null];
    const statements_elif_do = [null];
    //const statement_else = generator.statementToCode(block, 'ELSE') || '';

    const sequenceCheckFunction = `# helper function for sequence checks "t" for true, `+
        `"f" for false and "c" for lambda checks
def ${generator.FUNCTION_NAME_PLACEHOLDER_}(signal, checks: list, counter_id: str, do_break = False):
    if sequence_counter_.get(counter_id, None) is None:
        sequence_counter_[counter_id] = 0
    else:
        sequence_counter_[counter_id] += 1

    print(sequence_counter_[counter_id])

    check_result = False
    current = checks[sequence_counter_[counter_id]]

    match current[0]:
        case "t":
            check_result = signal == current[1]
        case "f":
            check_result = not signal == current[1]
        case "c":
            check_result = current[1](signal)

    if (not check_result and do_break) or sequence_counter_[counter_id] == len(checks):
        sequence_counter_[counter_id] = -1
        return check_result
    elif not check_result:
        sequence_counter_[counter_id] -= 1
        return check_result

    return False\n\n
    `

    const sequenceCheck = generator.provideFunction_('sequence_check', sequenceCheckFunction)

    return ''
}