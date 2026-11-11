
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


async function createEditor() {
    const container = document.getElementById('reteDiv');

    // Editor erstellen
    const editor = new Rete.NodeEditor();

    // Arbeitsfläche erstellen
    const area = new AreaPlugin(container);

    // Verbindungen ermöglichen
    const connection = new ConnectionPlugin();

    connection.addPreset(ConnectionPresets.classic.setup());

    // React-Renderer
    const render = new LitPlugin();

    render.addPreset(LitPresets.classic.setup());

    // Plugins verbinden
    editor.use(area);
    area.use(connection);
    area.use(render);

    // Socket erstellen
    const socket = new Rete.ClassicPreset.Socket('track');

    // Erster Node
    const nodeA = new Rete.ClassicPreset.Node('Gerade');

    nodeA.addOutput(
        'out',
        new Rete.ClassicPreset.Output(socket, 'Ausgang')
    );

    // Zweiter Node
    const nodeB = new Rete.ClassicPreset.Node('Kurve');

    nodeB.addInput(
        'in',
        new Rete.ClassicPreset.Input(socket, 'Eingang')
    );

    // Nodes hinzufügen
    await editor.addNode(nodeA);
    await editor.addNode(nodeB);

    // Positionen setzen
    await area.translate(nodeA.id, { x: 100, y: 100 });
    await area.translate(nodeB.id, { x: 400, y: 100 });

    // Verbindung erstellen
    await editor.addConnection(
        new Rete.ClassicPreset.Connection(
            nodeA, 'out',
            nodeB, 'in'
        )
    );

    // Ansicht an Nodes anpassen
    AreaExtensions.zoomAt(area, editor.getNodes());

    return { editor, area };
}

createEditor();
