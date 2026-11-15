/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';
import '../fields/code_editor_input';

const specialCustomImports = {
    type: 'special_custom_imports',
    style: "special_blocks",
    message0: 'Import Packages',
    extensions: ["event_hat"],
    tooltip: '',
    helpUrl: '',
};

const specialCustomCode = {
    type: 'special_custom_code',
    style: "special_blocks",
    message0: 'run code %1',
    args0: [
        {
            type: 'field_code_editor',
            name: 'CODE',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const specialInject = {
    type: 'special_inject',
    style: "special_blocks",
    message0: 'Inject',
    extensions: ["event_hat"],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const specialConvertBlock = {
    type: 'special_convert_block',
    style: "special_blocks",
    message0: 'convert %1',
    args0: [
        {
            type: 'input_statement',
            name: 'IN',
            check: null,
        },
    ],
    output: 'Boolean',
    tooltip: '',
    helpUrl: '',
};


export const specialBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    specialCustomImports,
    specialCustomCode,
    specialInject,
    specialConvertBlock,
]);
