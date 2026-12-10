import * as Blockly from 'blockly';

class BaseBottomRow extends Blockly.blockRendering.BottomRow {}

export class BottomRow extends Blockly.zelos.BottomRow {

    BaseBottomRow;

    /**
     * @param constants The rendering constants provider.
     */
    constructor(constants) {
        super(constants);

        this.BaseBottomRow = new BaseBottomRow(constants);
    }

    hasExternalOutput(block) {
        return !!block.outputConnection?.getCheck()?.some(
            check => this.constants_.ALLOWED_CHECKS_EXTERNAL_INPUT_SHAPES.includes(check)
        );
    }

    hasLeftSquareCorner(block) {
        if (this.hasExternalOutput(block)) {
            return !this.BaseBottomRow.hasLeftSquareCorner(block);
        }
        return super.hasLeftSquareCorner(block);
    }

    hasRightSquareCorner(block) {
        if (this.hasExternalOutput(block)) {
            return !this.BaseBottomRow.hasRightSquareCorner(block);
        }
        return super.hasRightSquareCorner(block);
    }
}