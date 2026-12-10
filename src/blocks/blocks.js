import * as Blockly from "blockly";

import {eventBlocks} from './events';
import {signalBlocks} from "./signals";
import {sequenceBlocks} from "./sequence";
import {flowBlocks} from "./flow";
import {specialBlocks} from "./special";
import {controlsBlocks} from "./controls";

import './block_extensions'

import * as ShareableProcedures from '@blockly/block-shareable-procedures';

const logoGravi = {
    type: 'logo_gravi',
    style: "event_blocks",
    message0: 'Gravi',
    extensions: ['init_hat_cap', 'update_hat_cap'],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const logoBlock = {
    type: 'logo_block',
    style: "loop_blocks",
    message0: 'block%1',
    args0: [
        {
            type: 'input_value',
            name: 'X',
            check: 'GTsignal',
        }
    ],
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}
const logoX = {
    type: 'logo_x',
    style: "signal_blocks",
    message0: 'x',
    output: 'GTsignal',
    tooltip: '',
    helpUrl: '',
}

const logoBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    logoGravi,
    logoBlock,
    logoX,
])

ShareableProcedures.unregisterProcedureBlocks()
export const blocks = {
    ...eventBlocks,
    ...signalBlocks,
    ...sequenceBlocks,
    ...flowBlocks,
    ...controlsBlocks,
    ...specialBlocks,
    ...ShareableProcedures.blocks,
    ...logoBlocks
}