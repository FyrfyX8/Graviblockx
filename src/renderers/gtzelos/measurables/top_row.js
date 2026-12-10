import * as Blockly from 'blockly';

class BaseTopRow extends Blockly.blockRendering.TopRow {}

export class TopRow extends Blockly.zelos.TopRow {

    BaseTopRow;

    /**
     * @param constants The rendering constants provider.
     */
    constructor(constants) {
        super(constants);

        this.BaseTopRow = new BaseTopRow(constants);
    }

    hasExternalOutput(block) {
        return !!block.outputConnection?.getCheck()?.some(
            check => this.constants_.ALLOWED_CHECKS_EXTERNAL_INPUT_SHAPES.includes(check)
        );
    }

    hasLeftSquareCorner(block) {
        if (this.hasExternalOutput(block)) {
            return !this.BaseTopRow.hasLeftSquareCorner(block);
        }
        return super.hasLeftSquareCorner(block);
    }

    hasRightSquareCorner(block) {
        if (this.hasExternalOutput(block)) {
            return !this.BaseTopRow.hasRightSquareCorner(block);
        }
        return super.hasRightSquareCorner(block);
    }
}