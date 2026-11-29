/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly';
import * as Editor from './core/editor';

import './index.css';

const editorDiv = document.getElementById('editorDiv');

const workspace = Editor.createEditor(editorDiv);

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
  displayCode();
});

window.addEventListener('beforeunload', (event) => {
    event.preventDefault();
    event.returnValue = true;
});

function displayCode() {
}

displayCode();

document.querySelectorAll('nav ul li > a').forEach(link => {
    link.addEventListener('click', event => {
        const li = link.parentElement;
        const submenu = li.querySelector(':scope > ul');

        if (!submenu) return;

        event.preventDefault();

        [...li.parentElement.children].forEach(sibling => {
            if (sibling !== li) {
                sibling.classList.remove('open');
                sibling.querySelectorAll('.open').forEach(child => {
                    child.classList.remove('open');
                });
            }
        });

        li.classList.toggle('open');
    });
});

document.addEventListener('click', event => {
    if (!event.target.closest('nav')) {
        document.querySelectorAll('nav li.open').forEach(li => {
            li.classList.remove('open');
        });
    }
});