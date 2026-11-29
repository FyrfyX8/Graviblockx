import * as Blockly from "blockly";

import {eventBlocks} from './events';
import {signalBlocks} from "./signals";
import {sequenceBlocks} from "./sequence";
import {flowBlocks} from "./flow";
import {specialBlocks} from "./special";
import {controlsBlocks} from "./controls";
import {textBlocks} from "./text";

export {overwriteBuildins} from './builtin_overwrites';
import * as ShareableProcedures from '@blockly/block-shareable-procedures';
import {common} from "blockly";

Blockly.Extensions.register('event_hat', function () {
    this.hat = 'cap';
});

const logoGravi = {
    type: 'logo_gravi',
    style: "event_blocks",
    message0: 'Gravi',
    extensions: ["event_hat"],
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
    ...textBlocks,
    ...ShareableProcedures.blocks,
    ...logoBlocks
}