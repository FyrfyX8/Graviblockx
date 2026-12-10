import * as Blockly from 'blockly';
import {registerContinuousToolbox} from "@blockly/continuous-toolbox";
import {toolboxCategories, toolboxEmpty} from './toolbox';
import {gtvisual, gtvisualDarkMode} from "../themes/gtvisual";
import {ejectInvalidSignalBlock, SequenceConnectionChecker} from "../blocks/sequence";
import '../renderers/gtzelos/gtzelos'

// Block imports
import {
    blocks,
} from '../blocks/blocks';

// code generation imports
import {generate_script} from "../generators/python/script_generator";

import {createPlayground} from '@blockly/dev-tools';

Blockly.common.defineBlocks(blocks);

registerContinuousToolbox()

Blockly.WorkspaceAudio.prototype.load = function() {};

Blockly.VerticalFlyout.prototype.getFlyoutScale = function() {
    const isMobile = (window.matchMedia('(max-width: 768px)').matches ||
        window.matchMedia('(max-height: 768px)').matches);
    if (isMobile) {
        return 0.4;
    }
    return 0.6;
};

Blockly.Scrollbar.scrollbarThickness = 15;

let currentTheme = gtvisual;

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

export async function createEditor(editorDiv, editorOptions = {}) {
    console.count('createEditor aufgerufen');
    if (workspace) {
        return workspace;
    }

    function createWorkspace(innerBlocklyDiv, options) {
        const toolbox = options.toolbox;
        options.toolbox = toolboxEmpty;

        workspace = Blockly.inject(innerBlocklyDiv, options);
        workspace.updateToolbox(toolbox);

        workspace.addChangeListener((event) => {
            ejectInvalidSignalBlock(workspace, event);
        });

        console.log(workspace);

        updateHats_()
        return workspace;
    }

    if (editorOptions.debug) {
        await createPlayground(editorDiv, createWorkspace, blocklyOptions)
    } else {
        createWorkspace(editorDiv, blocklyOptions);
    }

    return workspace;
}

export function getCode() {
    if (!(workspace instanceof Blockly.Workspace)) return;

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
    if (!(workspace instanceof Blockly.Workspace)) return;
    currentTheme = theme;
    workspace.setTheme(currentTheme);
    document.body.dataset.theme = currentTheme.name;
    updateHats_()
}

export function getProjectJSON() {
    if (!(workspace instanceof Blockly.Workspace)) return;
    return JSON.stringify(Blockly.serialization.workspaces.save(workspace));
}

export function loadProjectFromJSON(data) {
    if (!(workspace instanceof Blockly.Workspace)) return;
    Blockly.Events.disable();
    Blockly.serialization.workspaces.load(JSON.parse(data), workspace, true);
    Blockly.Events.enable();
}

export function clearWorkspace() {
    if (!(workspace instanceof Blockly.Workspace)) return;
    workspace.clear()
    workspace.clearUndo()
}

function updateHats_() {
    if (!(workspace instanceof Blockly.Workspace)) return;
    workspace.getAllBlocks(false).forEach((block) => {
        if (typeof block.updateHat === 'function') {
            block.updateHat();
        }
    });

    const flyout = workspace.getFlyout();
    if (flyout) {
        flyout.getWorkspace().getAllBlocks(false).forEach((block) => {
            if (typeof block.updateHat === 'function') {
                block.updateHat();
            }
        });
    }
}