/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as BlockCodeEditor from './block-code-editor'
import * as Blockly from 'blockly'

import * as TrackFlowEditor from './track-flow-editor'

const codeDiv = document.getElementById('generatedCode').firstChild;
const outputDiv = document.getElementById('output');

let code = "";


const EDITOR = {
  CODE: 'code',
  FLOW: 'flow',
}


const getCode = () => {
  try {

    code = BlockCodeEditor.getCode();

    codeDiv.innerText = code

    outputDiv.innerHTML = '';
  }
  catch (e) {
    console.error('error while generating code:', e);
  }

  codeDiv.innerText = code

  outputDiv.innerHTML = '';
};

function showEditor(editor) {
  document.getElementById('blocklyDiv').style.display =
      editor === 'code' ? 'block' : 'none';

  document.getElementById('reteDiv').style.display =
      editor === 'flow' ? 'block' : 'none';

  getCode()
}

showEditor(EDITOR.CODE)


// Whenever the workspace changes meaningfully, run the code again.
BlockCodeEditor.workspace.addChangeListener((e) => {
  // Don't run the code when the workspace finishes loading; we're
  // already running it once when the application starts.
  // Don't run the code during drags; we might have invalid state.
  if (
      e.isUiEvent ||
      e.type == Blockly.Events.FINISHED_LOADING ||
      BlockCodeEditor.workspace.isDragging()
  ) {
    return;
  }
  getCode();
});

getCode();