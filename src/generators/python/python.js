import * as Blockly from "blockly";
import './events';
import './signals'
import './sequence'
import './controls'
import './special'
import {injectThese} from './special';
import {pythonGenerator} from 'blockly/python';

const Variables = Blockly.Variables
const NameType = Blockly.Names.NameType

export {injectCode} from './special'

export const insertCode = {
    signalReceived: [],
    bridgeConnect: [],
    bridgeDisconnect : [],
    programStart: [],
    programEnd: [],
    customImport: [],
    variableDeclaration: [],
};

export const globalsInject = Object.fromEntries(
    Object.keys(insertCode).map(key => [key, []])
);

export const codeFor = {
    event_functions: {}
}

export const helperCalls = {
    signalReceived: new Set,
}

const RESERVED_WORDS = [
    'logger',
    'main_bridge',
    'script_end',
    'received_signal',
    'disconnect_callback',
    'notification_callback',
    'setup',
    'shutdown',
    'main',
]

export const DEFAULT_SIGNAL = '(gc.COLOR_RED, gc.STATUS_ALL, gc.STONE_BRIDGE)'

pythonGenerator.INDENT = '    ';

pythonGenerator.quote_ = function (string) {
    return '"' + string
        .replace(/\\/g, '\\\\')
        .replace(/"/g, '\\"')
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r') + '"';
};

pythonGenerator.addReservedWords(RESERVED_WORDS.join(','))

export const forBlock = Object.create(null);

export function resetVariables() {
    for (const value of Object.values(insertCode)) {
        value.length = 0;
    }

    for (const key of Object.keys(codeFor)) {
        codeFor[key] = {};
    }

    for (const value of Object.values(helperCalls)) {
        value.length = 0;
    }

    injectThese.length = 0
}

export function buildCodeFor(codeForTypeDict) {
    let code = '';

    for (let blockType in codeForTypeDict) {
        code += codeForTypeDict[blockType].join('');
    }

    return code;
}

export function getGlobals(block, generator) {
    const globals = [];
    const workspace = block.workspace;
    const usedVariables = Variables.allUsedVarModels(workspace) || [];
    for (const variable of usedVariables) {
        const varName = variable.getName();
        if (!block.getVarModels().includes(variable)) {
            globals.push(generator.getVariableName(varName));
        }
    }
    // Add developer variables.
    const devVarList = Variables.allDeveloperVariables(workspace);
    for (let i = 0; i < devVarList.length; i++) {
        globals.push(
            generator.nameDB_.getName(devVarList[i], NameType.DEVELOPER_VARIABLE),
        );
    }
    return globals;
}