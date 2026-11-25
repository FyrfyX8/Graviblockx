/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';

const controlsWaitSec = {
    type: 'controls_wait_s',
    style: "loop_blocks",
    message0: 'wait for %1s',
    args0: [
        {
            type: 'input_value',
            name: 'TIME',
            check: 'Number',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const controlsWaitMin = {
    type: 'controls_wait_min',
    style: "loop_blocks",
    message0: 'wait for %1min',
    args0: [
        {
            type: 'input_value',
            name: 'TIME',
            check: 'Number',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const controlsWaitHour = {
    type: 'controls_wait_h',
    style: "loop_blocks",
    message0: 'wait for %1h',
    args0: [
        {
            type: 'input_value',
            name: 'TIME',
            check: 'Number',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

export const controlsBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    controlsWaitSec,
    controlsWaitMin,
    controlsWaitHour,
])