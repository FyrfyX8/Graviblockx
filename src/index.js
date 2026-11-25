/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly';
import {registerContinuousToolbox} from "@blockly/continuous-toolbox";
import {save, load} from './serialization';
import {toolboxCategories} from './toolbox';
import {gtvisual} from "./themes/gtvisual";
import {ejectInvalidSignalBlock, SequenceConnectionChecker} from "./blocks/sequence";
import './renderers/gtzelos/gtzelos'
import './index.css';

// Block imports
import {blocks, unregisterProcedureBlocks} from '@blockly/block-shareable-procedures';
import * as GCBlocks from './blocks/blocks';

// code generation imports
import {forBlock} from './generators/python/python';
import {generate_script} from "./generators/python/script_generator";
import {pythonGenerator} from 'blockly/python';

import {createPlayground} from '@blockly/dev-tools';

// Register the blocks and generator with Blockly
unregisterProcedureBlocks();
Blockly.common.defineBlocks(blocks);
Blockly.common.defineBlocks(GCBlocks.blocks);
GCBlocks.overwriteBuildins()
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

const defaultOptions = {
  toolbox: toolboxCategories,
  renderer: 'gtzelos',
  plugins: {
    connectionChecker: SequenceConnectionChecker,
    flyoutsVerticalToolbox: 'ContinuousFlyout',
    metricsManager: 'ContinuousMetrics',
    toolbox: 'ContinuousToolbox',
  },
  zoom: {
    controls: true,
    wheel: true,
    startScale: 0.6,
    maxScale: 1.5,
    minScale: 0.1,
    scaleSpeed: 1.1,
  },
  theme: gtvisual,
};

let workspace;

function createWorkspace(innerBlocklyDiv, options) {
  workspace = Blockly.inject(innerBlocklyDiv, options);

  window.workspace = workspace;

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

  return workspace;
}



/**
 * @override
 */
Blockly.VerticalFlyout.prototype.getFlyoutScale = function() {
  return 0.6;
};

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

createPlayground(blocklyDiv, createWorkspace, defaultOptions);

//createWorkspace(blocklyDiv, defaultOptions);