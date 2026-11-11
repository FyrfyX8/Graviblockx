/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly';
import {registerContinuousToolbox} from "@blockly/continuous-toolbox";
import {blocks} from './blocks/text';
import {eventBlocks} from './blocks/events';
import {signalBlocks} from "./blocks/signals";
import {sequenceBlocks, ejectInvalidSignalBlock, SequenceConnectionChecker} from "./blocks/sequence";
import {specialBlocks} from "./blocks/special";
import {forBlock} from './generators/python/python';
import {generate_script} from "./generators/python/script_generator";
import {pythonGenerator} from 'blockly/python';
import {save, load} from './serialization';
import {toolboxCategories} from './toolbox';
import {gtvisual} from "./themes/gtvisual";
import './index.css';
import './renderers/gtzelos/gtzelos'

// Register the blocks and generator with Blockly
Blockly.common.defineBlocks(blocks);
Blockly.common.defineBlocks(eventBlocks);
Blockly.common.defineBlocks(signalBlocks);
Blockly.common.defineBlocks(sequenceBlocks);
Blockly.common.defineBlocks(specialBlocks);
Object.assign(pythonGenerator.forBlock, forBlock);

// Set up UI elements and inject Blockly
registerContinuousToolbox();

// set hat extention for Event Blocks
Blockly.Extensions.register('event_hat', function () {
  this.hat = 'cap';
});

const codeDiv = document.getElementById('generatedCode').firstChild;
const outputDiv = document.getElementById('output');
const blocklyDiv = document.getElementById('blocklyDiv');
const workspace = Blockly.inject(blocklyDiv, {
  toolbox: toolboxCategories,
  renderer: 'gtzelos',
  plugins: {
    connectionChecker: SequenceConnectionChecker,
    flyoutsVerticalToolbox: 'ContinuousFlyout',
    metricsManager: 'ContinuousMetrics',
    toolbox: 'ContinuousToolbox',
  },
  zoom: {
    controls: false,
    wheel: false,
    startScale: 0.6,
    maxScale: 1,
    minScale: 0.4,
    scaleSpeed: 1.1,
  },
  theme: gtvisual,
});

let code = ""

const runCode = () => {

  try {
    code = generate_script(workspace);
  }
  catch (e) {
  }

  codeDiv.innerText = code

  outputDiv.innerHTML = '';
};

// Load the initial state from storage and run the code.
load(workspace);
runCode();

// Every time the workspace changes state, save the changes to storage.
workspace.addChangeListener((e) => {
  // UI events are things like scrolling, zooming, etc.
  // No need to save after one of these.
  if (e.isUiEvent) return;
  save(workspace);
});

// Whenever the workspace changes meaningfully, run the code again.
workspace.addChangeListener((e) => {
  // Don't run the code when the workspace finishes loading; we're
  // already running it once when the application starts.
  // Don't run the code during drags; we might have invalid state.
  if (
    e.isUiEvent ||
    e.type == Blockly.Events.FINISHED_LOADING ||
    workspace.isDragging()
  ) {
    return;
  }
  runCode();
});

// check
workspace.addChangeListener((event) => {
  ejectInvalidSignalBlock(workspace, event);
});