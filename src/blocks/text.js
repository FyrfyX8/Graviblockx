/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';

const textPrint = {
  type: 'text_print',
  style: 'text_blocks',
  message0: 'print %1',
  args0: [
    {
      type: 'input_value',
      name: 'TEXT',
      check: 'String',
    },
  ],
  previousStatement: null,
  nextStatement: null,
  tooltip: '',
  helpUrl: '',
};

export const textBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
  textPrint,
]);
