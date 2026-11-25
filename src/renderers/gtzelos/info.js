import * as Blockly from 'blockly';
import {FlowHandle} from '../../input/flow_handle'
import {FlowHandleMeasurable} from "./measurables/flow_handle";
import {ExternalValueInput} from './measurables/externalValueInput';
import {TopRow} from './measurables/top_row';
import {BottomRow} from "./measurables/bottom_row";

const Types = Blockly.blockRendering.Types

class BaseRenderInfo extends Blockly.blockRendering.RenderInfo {}

export class RenderInfo extends Blockly.zelos.RenderInfo {

    customDraw;
    hasFlowConnection;
    hasExternalOutput;

    BaseRenderInfo;

    constructor(renderer, block) {
        super(renderer, block);

        this.topRow = new TopRow(this.constants_);
        this.bottomRow = new BottomRow(this.constants_);

        this.BaseRenderInfo = new BaseRenderInfo(renderer, block);

        this.hasExternalOutput = (this.outputConnection?.connectionModel.getCheck()?.some(
            check => this.constants_.ALLOWED_CHECKS_EXTERNAL_INPUT_SHAPES.includes(check)
        ))

        this.customDraw = false;
        this.hasFlowConnection = false;

        if (this.hasExternalOutput) {
            this.customDraw = true
        }
    }

    addInput_(input, activeRow) {
        if (input instanceof FlowHandle) {
            this.customDraw = true;
            this.hasFlowConnection = true;
            activeRow.elements.push(
                new FlowHandleMeasurable(this.constants_, input)
            );
            activeRow.hasExternalInput = true;
            return;
        }
        if (input.connection?.getCheck()?.some(
            check => this.constants_.ALLOWED_CHECKS_EXTERNAL_INPUT_SHAPES.includes(check)
        )) {
            this.customDraw = true;
            activeRow.elements.push(
                new ExternalValueInput(this.constants_, input)
            );
            activeRow.hasExternalInput = true;
            return;
        }
        super.addInput_(input, activeRow);
    }

    shouldStartNewRow_(currInput, prevInput) {
        if (prevInput instanceof ExternalValueInput) return true;
        if (prevInput instanceof FlowHandle) return true;
        return super.shouldStartNewRow_(currInput, prevInput);
    }

    getNegativeSpacing_(elem) {

        if (!elem || !this.outputConnection || this.hasExternalOutput) return 0;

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

    getSpacerRowHeight_(prev, next) {
        if (next === this.bottomRow) {
            const customHeight = this.constants_.BLOCK_EXTRA_SPACER_BOTTOM_ROW_HEIGHT[this.block_.type];

            if (customHeight) return customHeight;
        }

        if (prev === this.topRow) {
            const customHeight = this.constants_.BLOCK_EXTRA_SPACER_TOP_ROW_HEIGHT[this.block_.type];

            if (customHeight) return customHeight;
        }

        return super.getSpacerRowHeight_(prev, next);
    }

    finalize_() {
        super.finalize_();

        if (this.block_.type === 'special_custom_imports_import') {
            console.log(this.block_.height)
        }
    }
}