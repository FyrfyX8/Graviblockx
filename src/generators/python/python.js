/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import './events';
import {Order, pythonGenerator} from 'blockly/python';

export const insertCode = {
    "on_bridge_disconnect" : [],
    "on_signal_received": [],
    "on_bridge_connected": [],
    "on_program_shutdown": [],
    "on_program_start": [],
    "at_import:" : [],
    "at_custom_import" : [],
    "at_variable_declaration": [],
};

export const forBlock = Object.create(null);