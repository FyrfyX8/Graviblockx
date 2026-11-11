import * as Blockly from 'blockly';
import {ConstantProvider} from './constants';

export class Renderer extends Blockly.zelos.Renderer {

    makeRenderInfo_(block) {
        return super.makeRenderInfo_(block);
    }

    makeConstants_() {
        return new ConstantProvider();
    }
}

Blockly.blockRendering.register('gtzelos', Renderer);