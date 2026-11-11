/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';

const eventReceivedPowerSignal = {
    type: 'event_received_power_signal',
    style: "event_blocks",
    message0: 'when Power signal received %1',
    extensions: ["event_hat"],
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const signalReceivedPowerSignal = {
    type: 'signal_received_power_signal',
    style: "event_blocks",
    message0: 'received signal %1',
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
}

const eventOnScriptStart = {
    type: 'event_on_script_start',
    style: "event_blocks",
    message0: 'when script started %1',
    extensions: ["event_hat"],
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventOnScriptEnd = {
    type: 'event_on_script_end',
    style: "event_blocks",
    message0: 'when script is done %1',
    extensions: ["event_hat"],
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventConnectConnected = {
    type: 'event_connect_connected',
    style: "event_blocks",
    message0: 'when Connect connected %1',
    extensions: ["event_hat"],
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventConnectDisconnected = {
    type: 'event_connect_disconnected',
    style: "event_blocks",
    message0: 'when Connect disconnected %1',
    extensions: ["event_hat"],
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

export const eventBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    eventReceivedPowerSignal,
    signalReceivedPowerSignal,
]);
