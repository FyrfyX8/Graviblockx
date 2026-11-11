import * as Blockly from 'blockly';
import {ConstantProvider} from './constants';
import {RenderInfo} from "./info";

export class Renderer extends Blockly.zelos.Renderer {

    makeRenderInfo_(block) {
        return new RenderInfo(this, block);
    }

    makeConstants_() {
        return new ConstantProvider();
    }
}

Blockly.blockRendering.register('gtzelos', Renderer);