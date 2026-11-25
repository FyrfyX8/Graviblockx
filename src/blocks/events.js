/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';

const eventOnReceivedPowerSignal = {
    type: 'event_on_received_power_signal',
    style: "event_blocks",
    message0: 'when Power signal received',
    extensions: ["event_hat"],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventReceivedPowerSignal = {
    type: 'event_signal_received_power_signal',
    style: "event_blocks",
    message0: 'received signal',
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
}

const eventOnScriptStart = {
    type: 'event_on_script_start',
    style: "event_blocks",
    message0: 'when script started',
    extensions: ["event_hat"],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventOnScriptEnd = {
    type: 'event_on_script_end',
    style: "event_blocks",
    message0: 'before script ends',
    extensions: ["event_hat"],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventConnectConnected = {
    type: 'event_connect_connected',
    style: "event_blocks",
    message0: 'after Connect connected',
    extensions: ["event_hat"],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventConnectDisconnected = {
    type: 'event_connect_disconnected',
    style: "event_blocks",
    message0: 'after Connect disconnected',
    extensions: ["event_hat"],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

export const eventBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    eventOnReceivedPowerSignal,
    eventReceivedPowerSignal,
    eventOnScriptStart,
    eventOnScriptEnd,
    eventConnectConnected,
    eventConnectDisconnected,
]);
