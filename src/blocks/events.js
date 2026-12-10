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
    extensions: ['init_hat_cap', 'update_hat_cap'],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventReceivedPowerSignal = {
    type: 'signal_received_power_signal',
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
    extensions: ['init_hat_cap', 'update_hat_cap'],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventOnScriptEnd = {
    type: 'event_on_script_end',
    style: "event_blocks",
    message0: 'before script ends',
    extensions: ['init_hat_cap', 'update_hat_cap'],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventConnectConnected = {
    type: 'event_connect_connected',
    style: "event_blocks",
    message0: 'after Connect connected',
    extensions: ['init_hat_cap', 'update_hat_cap'],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventConnectDisconnected = {
    type: 'event_connect_disconnected',
    style: "event_blocks",
    message0: 'after Connect disconnected',
    extensions: ['init_hat_cap', 'update_hat_cap'],
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const eventScheduleShutdown = {
    type: 'event_schedule_shutdown',
    style: "event_blocks",
    message0: 'schedule shutdown',
    previousStatement: null,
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
    eventScheduleShutdown,
]);
