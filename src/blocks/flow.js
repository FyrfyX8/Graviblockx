import * as Blockly from 'blockly/core';

const flowConnectionTest = {
    type: 'flow_connection_test',
    style: "flow_blocks",
    message0: 'Test Connection %1 t %2',
    args0: [
        {
            type: 'flow_connection',
            name: 'TEST',
            check: null,
        },
        {
            type: 'flow_connection',
            name: 'TEST2',
            check: null,
        },
    ],
    output: 'Boolean',
    tooltip: '',
    helpUrl: '',
};

export const flowBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    flowConnectionTest
])