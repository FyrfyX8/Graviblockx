
import * as Rete from 'rete';

import { AreaPlugin, AreaExtensions } from 'rete-area-plugin';
import {
    ConnectionPlugin,
    Presets as ConnectionPresets
} from 'rete-connection-plugin';

import {
    LitPlugin,
    Presets as LitPresets
} from '@retejs/lit-plugin';

export const container = document.getElementById('blocklyDiv');

export const editor = new Rete.NodeEditor();

export const workspace = new AreaPlugin(container);

export const connection = new ConnectionPlugin();

export const render = new LitPlugin();

export const preset = Rete.ClassicPreset

const sockets = {};

class TypedSocket extends preset.Socket {
    constructor(types) {
        super();
        this.types = types;
    }


}

export async function createEditor() {
    connection.addPreset(ConnectionPresets.classic.setup());

    render.addPreset(LitPresets.classic.setup());

    editor.use(workspace);
    workspace.use(connection);
    workspace.use(render);

    sockets[null] = new TypedSocket(null);

    const test_node = new preset.Node('test_node');

    test_node.addInput('test', new preset.Input(sockets[null]));

    console.log(test_node);
    await editor.addNode(test_node);

    await AreaExtensions.zoomAt(workspace, editor.getNodes())
}

async function addConnection(){

}
