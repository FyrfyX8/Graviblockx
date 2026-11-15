import * as Blockly from 'blockly';
import {ConstantProvider} from './constants';
import {RenderInfo} from "./info";
import {Drawer} from "./drawer";

export class Renderer extends Blockly.zelos.Renderer {

    makeRenderInfo_(block) {
        return new RenderInfo(this, block);
    }

    makeConstants_() {
        return new ConstantProvider();
    }

    makeDrawer_(block, info) {
        return new Drawer(block, info);
    }
}

Blockly.blockRendering.register('gtzelos', Renderer);