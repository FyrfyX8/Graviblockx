import * as Blockly from 'blockly';
import {FlowSocket} from '../../input/flow_socket'
import {FlowSocketMeasurable} from "./measurables/flow_socket";
import {logic} from "blockly/blocks";

const Types = Blockly.blockRendering.Types


export class RenderInfo extends Blockly.zelos.RenderInfo {

    constructor(renderer, block) {
        super(renderer, block);

        this.hasFlowConnection = false;
    }

    addInput_(input, activeRow) {
        if (input instanceof FlowSocket) {
            this.hasFlowConnection = true;
            activeRow.elements.push(
                new FlowSocketMeasurable(this.constants_, input)
            );
            activeRow.hasExternalInput = true;
            return;
        }
        super.addInput_(input, activeRow);
    }

    shouldStartNewRow_(currInput, prevInput) {
        if (prevInput instanceof FlowSocket) return true;
        return super.shouldStartNewRow_(currInput, prevInput);
    }

    getNegativeSpacing_(elem) {

        if (!elem || !this.outputConnection) {
            return 0;
        }

        const connectionHeight = this.outputConnection.height;
        const connectionWidth = this.outputConnection.width;
        const outerShape = this.outputConnection.shape.type;
        const constants = this.constants_

        // if type is field
        if ((elem.type & Types.FIELD) >= 1) {
            if (
                outerShape === constants.SHAPES.ASKEW) {

                const height = connectionHeight;
                const factor = height < 60 ? 1 : 1.5;

                return (
                    connectionWidth -
                    constants.SHAPE_IN_SHAPE_PADDING[outerShape][0] *
                    factor
                );
            }
        }

        // if type is inlineInputs
        if ((elem.type & Types.INLINE_INPUT) >= 1) {
             const connectedBlock = elem.connectedBlock;
             const innerShape = connectedBlock
                 ? connectedBlock.pathObject.outputShapeType
                 : elem.shape.type;

             if (
                 outerShape === constants.SHAPES.ASKEW) {

                 const height = connectionHeight;
                 const factor = height < 60 ? 1 : Math.min(1.3, height / 100);
                 const extraPadding = height < 60 ? 1 : constants.SHAPE_EXTRA_PADDING_FACTOR[innerShape];

                 return (
                     connectionWidth -
                     constants.SHAPE_IN_SHAPE_PADDING[outerShape][innerShape] *
                     factor *
                     extraPadding
                 );
             }
        }

        return super.getNegativeSpacing_(elem);
    }
}