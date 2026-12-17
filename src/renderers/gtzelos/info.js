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

    lastInputNegativeSpacing = 0;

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

    createRows_() {
        super.createRows_();
        for (let i = 0; i < this.rows.length; i++) {
            const currentRow = this.rows[i];
            const previousRow = this.rows[i - 1]??  null;
            const nextRow = this.rows[i + 1]??  null;

            if (previousRow?.hasStatement) {
                if (nextRow?.hasStatement || (nextRow === this.bottomRow && this.block_.nextConnection)) {
                    if (!(currentRow.hasStatement || currentRow.hasInlineInput)) {
                        currentRow.minHeight = 50;
                    }
                }
            }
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

    getInRowSpacing_(prev, next) {
        const constants = this.constants_;
        for (const elem of [prev, next]) {
            if (!elem) continue;

            if (!Types.isInlineInput(elem)) continue;

            const connectedBlock = elem.connectedBlock;

            const innerShape = connectedBlock
                ? connectedBlock.pathObject?.outputShapeType
                : elem.shape?.type;

            if (innerShape === constants.SHAPES.ASKEW) {
                const connectedBlockHeight = connectedBlock?.height ?? 0;
                let spacing = Math.max(Math.min(connectedBlockHeight / 4, 120), 10);
                if (!next && !this.block_.outputConnection) {
                    spacing *= Math.max(1.5 / (spacing / 10), 1);
                }
                return spacing;
            }
        }
        return super.getInRowSpacing_(prev, next);
    }

    getDesiredRowWidth_(row) {
        const constants = this.constants_;
        const width = super.getDesiredRowWidth_(row);

        if (constants.BLOCK_MIN_WIDTH[this.block_.type]) {
            return Math.max(width, constants.BLOCK_MIN_WIDTH[this.block_.type]);
        }

        return width;
    }

    getNegativeSpacing_(elem) {

        if (!elem || !this.outputConnection || this.hasExternalOutput) {
            return 0;
        }

        const connectionHeight = this.outputConnection.height;
        const connectionWidth = this.outputConnection.width;
        const outerShape = this.outputConnection.shape.type;
        const constants = this.constants_

        // if type is field
        if (Types.isField(elem)) {
            if (outerShape === constants.SHAPES.ASKEW) {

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
        if (Types.isInlineInput(elem)) {
             const connectedBlock = elem.connectedBlock;
             const innerShape = connectedBlock
                 ? connectedBlock.pathObject.outputShapeType
                 : elem.shape.type;

             if (outerShape === constants.SHAPES.ASKEW || innerShape === constants.SHAPES.ASKEW) {

                 const height = connectionHeight;
                 const factor = height < 60 ? 1 : Math.min(1.3, height / 100);
                 const extraPadding = height < 60 ? 1 : constants.SHAPE_EXTRA_PADDING_FACTOR[outerShape][innerShape];

                 const calculated = (
                     connectionWidth -
                     constants.SHAPE_IN_SHAPE_PADDING[outerShape][innerShape] *
                     factor *
                     extraPadding
                 );

                 this.lastInputNegativeSpacing = calculated;

                 return calculated;
             }
        }
        const superResult = super.getNegativeSpacing_(elem);

        if (Types.isInlineInput(elem) && this.lastInputNegativeSpacing !== 0) {
            return (superResult < this.lastInputNegativeSpacing)? superResult : this.lastInputNegativeSpacing;
        }
        return superResult;
    }

    adjustXPosition_() {
        super.adjustXPosition_();
        // adjustment for Askew output
        const notchTotalWidth =
            this.constants_.NOTCH_OFFSET_LEFT + this.constants_.NOTCH_WIDTH;
        let minXPos = notchTotalWidth;
        for (let i = 2; i < this.rows.length - 1; i += 2) {
            const prevSpacer = this.rows[i - 1];
            const row = this.rows[i];
            const nextSpacer = this.rows[i + 1];

            const hasPrevNotch =
                i === 2
                    ? !!this.topRow.hasPreviousConnection
                    : !!prevSpacer.followsStatement;
            const hasNextNotch =
                i + 2 >= this.rows.length - 1
                    ? !!this.bottomRow.hasNextConnection
                    : !!nextSpacer.precedesStatement;

            if (Types.isInputRow(row) && row.hasStatement) {
                row.measure();
                minXPos =
                    row.width - (row.getLastInput()?.width ?? 0) + notchTotalWidth;
            } else if (
                hasPrevNotch &&
                (i === 2 || hasNextNotch) &&
                Types.isInputRow(row) &&
                !row.hasStatement
            ) {
                let xCursor = row.xPos;
                let prevInRowSpacer = null;
                for (let j = 0; j < row.elements.length; j++) {
                    const elem = row.elements[j];
                    if (Types.isSpacer(elem)) {
                        prevInRowSpacer = elem;
                    }
                    if (Types.isInput(elem)) {
                        const extraWidth = (elem.connectedBlock?.pathObject.outputShapeType ===
                            this.constants_.SHAPES.ASKEW || elem.shape.type === this.constants_.SHAPES.ASKEW) ? 10 : 0;
                        if (xCursor <= minXPos && prevInRowSpacer) {
                            prevInRowSpacer.width += extraWidth;
                        }
                    }
                    xCursor += elem.width;
                }
            }
        }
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
        this.lastInputNegativeSpacing = 0;
        super.finalize_();
    }
}