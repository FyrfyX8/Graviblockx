import * as Blockly from 'blockly'

export class FlowSocket extends Blockly.inputs.EndRowInput {

    constructor(name, block) {
        super(name, block);

        this.connection = this.makeConnection(Blockly.ConnectionType.INPUT_VALUE);

        this.connection.isDynamicShape = false;
    }
}

Blockly.registry.register(Blockly.registry.Type.INPUT, 'flow_connection', FlowSocket);