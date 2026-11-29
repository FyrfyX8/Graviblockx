import * as Blockly from 'blockly';
import {registerContinuousToolbox} from "@blockly/continuous-toolbox";
import {toolboxCategories} from './toolbox';
import {gtvisual, gtvisualDarkMode} from "../themes/gtvisual";
import {ejectInvalidSignalBlock, SequenceConnectionChecker} from "../blocks/sequence";
import '../renderers/gtzelos/gtzelos'

// Block imports
import {blocks, overwriteBuildins} from '../blocks/blocks';

// code generation imports
import {forBlock} from '../generators/python/python';
import {generate_script} from "../generators/python/script_generator";
import {pythonGenerator} from 'blockly/python';

import {createPlayground} from '@blockly/dev-tools';
import {Scrollbar} from "blockly";

Blockly.common.defineBlocks(blocks);
overwriteBuildins()

registerContinuousToolbox()

Blockly.WorkspaceAudio.prototype.load = function() {};

Blockly.VerticalFlyout.prototype.getFlyoutScale = function() {
    return 0.6;
};

Blockly.Scrollbar.scrollbarThickness = 15;

let currentTheme = gtvisualDarkMode;

const blocklyOptions = {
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
    theme: currentTheme,
    grid: {
        spacing: 60,
        length: 8,
        colour: currentTheme.componentStyles.gridColour,
        snap: false,
    },
};

let workspace = null;

export function createEditor(editorDiv, editorOptions = {}) {
    console.count('createEditor aufgerufen');
    if (workspace) {
        return workspace;
    }

    function createWorkspace(innerBlocklyDiv) {

        workspace = Blockly.inject(innerBlocklyDiv, blocklyOptions);

        workspace.addChangeListener((event) => {
            ejectInvalidSignalBlock(workspace, event);
        });

        return workspace;
    }

    if (editorOptions.debug) {
        createPlayground(editorDiv, createWorkspace, blocklyOptions);
    } else {
        createWorkspace(editorDiv);
    }

    return workspace;
}
export function getCode() {
    if (!workspace) {
        return '';
    }

    let code = '';

    try {
        code = generate_script(workspace);
    }
    catch (e) {
        console.log(e)
    }

    return code;
}

export function setTheme(theme) {
    currentTheme = theme;
    workspace.setTheme(currentTheme);
}