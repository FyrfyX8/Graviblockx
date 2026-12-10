import {pythonGenerator, Order} from 'blockly/python';
import * as common from './python'

const originalScrub = pythonGenerator.scrub_.bind(pythonGenerator);
pythonGenerator.scrub_ = function (block, code, thisOnly) {
    // disable generation of code for nextConnection of Inject block, it handles the code themselves
    if (block.type === 'special_inject') {
        return code;
    }
    return originalScrub(block, code, thisOnly);
};

pythonGenerator.forBlock['special_custom_imports'] = function (block, generator) {
    let code = ''
    for (let i = 1; block.getInput('DUMMY' + i); i++) {
        const valueFrom = block.getFieldValue('FROM' + i) || '';
        const valueImport = block.getFieldValue('IMPORT' + i) || '';
        const valueAs = block.getFieldValue('AS' + i) || '';
        code += `${valueFrom && 'from ' + valueFrom + ' '}`
        code += `${valueImport && 'import ' + valueImport + (valueAs && ' ')}`
        code += `${valueAs && 'as ' + valueAs}\n`
    }

    common.insertCode.customImport.push(code)

    return code;
}

pythonGenerator.forBlock['special_custom_code_statement'] = function (block, generator) {
    return block.getFieldValue('CODE')
}

pythonGenerator.forBlock['special_custom_code_value'] = function (block, generator) {
    return [block.getFieldValue('CODE'), Order.ATOMIC]
}

export const injectThese = [];
let injectPass = false;
export function injectCode(workspace) {
    pythonGenerator.init(workspace)
    console.log(injectThese)
    injectPass = true;
    for (let block of injectThese) {
        pythonGenerator.blockToCode(block)
    }
    injectPass = false;
}

function specialInjectAtHelper() {
    const injectAt = {};
    Object.entries(common.insertCode).forEach(([key, value]) =>
        injectAt[key.toUpperCase()] = common.insertCode[key]);
    return injectAt;
}

function specialInjectGlobalsHelper() {
    const injectAt = {};
    Object.entries(common.globalsInject).forEach(([key, value]) =>
        injectAt[key.toUpperCase()] = common.globalsInject[key]);
    return injectAt;
}

pythonGenerator.forBlock['special_inject'] = function (block, generator) {
    const code = generator.blockToCode(block.getNextBlock())

    if (!injectThese.includes(block)) {
        injectThese.push(block);
    }
    if (injectPass) {
        const injectAt = specialInjectAtHelper()[block.getFieldValue('INJECT')];
        const desiredIndex = block.getFieldValue('INDEX');
        const lastPossibleIndex = injectAt.length;
        const injectIndex = {
            FIRST: 0,
            INDEX: desiredIndex >= 0 ? Math.min(desiredIndex, lastPossibleIndex) :
                Math.max(lastPossibleIndex + desiredIndex, 0),
            LAST: lastPossibleIndex,
        };
        const injectGlobals = specialInjectGlobalsHelper()[block.getFieldValue('INJECT')];
        const globals = common.getGlobals(block, generator);
        for (let global of globals) {
            console.log(injectAt, global);
            if (injectGlobals.includes(global)) {
                continue
            }
            injectGlobals.push(global);
        }
        if (code) {
            injectAt.splice(injectIndex[block.getFieldValue('ORDER')], 0, code)
        }
    }

    return code;
}

pythonGenerator.forBlock['special_log'] = function (block, generator) {
    const logLevel = {
      INFO: 'info',
      WARNING: 'warning',
      ERROR: 'error',
    };

    const message = generator.valueToCode(block, 'MESSAGE', Order.NONE)

    const code = `logger.${logLevel[block.getFieldValue('LEVEL')]}(${message})`;

    return code;
}

