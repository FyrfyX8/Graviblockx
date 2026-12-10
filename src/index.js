/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly';
import * as Editor from './core/editor';

import {gtvisual, gtvisualDarkMode} from "./themes/gtvisual";

import { EditorView} from '@codemirror/view';
import { python } from '@codemirror/lang-python';
import { syntaxHighlighting, defaultHighlightStyle } from '@codemirror/language';

import './index.css';

import * as PopupAbout from './popups/about/about';
import * as PopupImprint from './popups/imprint/imprint';

const editorDiv = document.getElementById('editorDiv');
const codeViewerDiv = document.getElementById('codeViewerDiv');
const codeSidebarContainer = document.getElementById('codeSidebarContainer');
const codeSidebarBar = document.getElementById('codeSidebarBar');

const popupOverlay = document.getElementById('popupOverlay');
const popupContainer = document.getElementById('popupContainer');

let unsavedChanges = false;

let currentPopup = null;

const editorSettings = {
    debug: false
}

const workspace = await Editor.createEditor(editorDiv, editorSettings);

const codeViewer = new EditorView({
    doc: Editor.getCode(),

    extensions: [
        python(),
        syntaxHighlighting(defaultHighlightStyle),

        EditorView.editable.of(false),
    ],

    parent: codeViewerDiv,
});

// Whenever the workspace changes meaningfully, run the code again.
workspace.addChangeListener((e) => {
  // Don't run the code when the workspace finishes loading; we're
  // already running it once when the application starts.
  // Don't run the code during drags; we might have invalid state.
  if (
      e.isUiEvent ||
      e.type === Blockly.Events.FINISHED_LOADING ||
      workspace.isDragging()
  ) {
    return;
  }
  displayCode();
});

workspace.addChangeListener((e) => {
    console.log(e.type)
    if (e.isUiEvent || e.type === Blockly.Events.VIEWPORT_CHANGE) return;

    unsavedChanges = true;
});

function displayCode() {
    const code = Editor.getCode()

    codeViewer.dispatch({
        changes: {
            from: 0,
            to: codeViewer.state.doc.length,
            insert: code
        }
    });
}

displayCode();

function updateTheme(theme) {
    Editor.setTheme(theme);
    codeSidebarBar.style.backgroundColor = theme.componentStyles.flyoutBackgroundColour;
    codeSidebarBar.style.color = theme.componentStyles.flyoutForegroundColour;
    codeSidebarContainer.style.backgroundColor = theme.componentStyles.toolboxBackgroundColour;
    document.body.dataset.theme = theme.name;
}

const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function matchSystemTheme() {
    if (systemTheme.matches) {
        updateTheme(gtvisualDarkMode);
    } else {
        updateTheme(gtvisual);
    }
}

// match theme on start
matchSystemTheme();

// if theme changes update theme
systemTheme.addEventListener('change', matchSystemTheme);

export async function openPopup(html) {
    closePopup();

    popupContainer.innerHTML = html;
    popupOverlay.classList.add('active');

    currentPopup = name;
}

export function closePopup() {
    popupContainer.innerHTML = '';
    popupOverlay.classList.remove('active');

    currentPopup = null;
}

window.addEventListener('beforeunload', (event) => {
    if (unsavedChanges) {
        event.preventDefault();
        event.returnValue = true;
    }
});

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

// Menu button functions

document.getElementById('exportPy').addEventListener('click', async (e) => {
    e.preventDefault();

    const code = Editor.getCode();

    const blob = new Blob([code], { type: 'text/x-python;charset=utf-8' });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'graviblockx_script.py';

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
})

document.getElementById('save').addEventListener('click', async (e) => {
    e.preventDefault();

    console.log("save")
    const data = Editor.getProjectJSON()

    const blob = new Blob([data], { type: 'text/x-json;charset=utf-8' });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'graviblockx_project.gblx0';

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
    unsavedChanges = false;
})

const fileSavePickerOptions = {
    id: 'graviblockx_save_as_project',
    types: [
        {
            description: 'Graviblockx Project',
            accept: {
                '*/gblx': ['.gblx0']
            }
        }
    ],
}

const createWritableOptions = {

}

document.getElementById('saveAs').addEventListener('click', async (e) => {
    e.preventDefault();
    const data = Editor.getProjectJSON()
    try {
        const handle = await window.showSaveFilePicker(fileSavePickerOptions);
        const file = await handle.createWritable()
        await file.write(data);
        await file.close();
    } catch (e) {
        console.error(e);
    }
    unsavedChanges = false;
})

const fileOpenPickerOptions = {
    id: 'graviblockx_open_project',
    types: [
        {
            description: 'Graviblockx Project',
            accept: {
                '*/.gblx': ['.gblx0']
            }
        }
    ],
    multiple: false,

}

document.getElementById('open').addEventListener('click', async (e) => {
    try {
        const handle = await window.showOpenFilePicker(fileOpenPickerOptions);
        const file = await handle[0].getFile()

        Editor.loadProjectFromJSON(await file.text());
        displayCode()
    } catch (err) {
        console.error(err);
    }
})

document.getElementById('new').addEventListener('click', (e) => {
    let result = true
    if (unsavedChanges) {
        result = confirm('Do you want to clear the Workspace?')
    }
    if (result) {
        Editor.clearWorkspace()
    }
})

document.getElementById('about').addEventListener('click', async (e) => {
    e.preventDefault();
    await openPopup(PopupAbout.html)
})

document.getElementById('imprint').addEventListener('click', async (e) => {
    e.preventDefault();
    await openPopup(PopupImprint.html)
})

popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) {
        closePopup();
    }
});

codeSidebarBar.addEventListener('click', (e) => {
    e.preventDefault();
    codeSidebarContainer.classList.toggle('collapsed');

    function resizeBlockly() {
        Blockly.svgResize(workspace);

        if (codeSidebarContainer.classList.contains('animating')) {
            requestAnimationFrame(resizeBlockly);
        }
    }

    codeSidebarContainer.classList.add('animating');
    requestAnimationFrame(resizeBlockly);

    codeSidebarContainer.addEventListener('transitionend', () => {
        codeSidebarContainer.classList.remove('animating');
        Blockly.svgResize(workspace);
    }, { once: true });
});