import * as Blockly from 'blockly';
import {FlowSocket} from "../../input/flow_socket";
import {FlowSocketMeasurable} from "./measurables/flow_socket";

export class Drawer extends Blockly.zelos.Drawer {
    drawOutline_() {
        if (this.info_.hasFlowConnection) {

            console.log("draw flow connection")

            this.drawTop_();

            for (let r = 1; r < this.info_.rows.length - 1; r++) {
                const previousRow = this.info_.rows[r-2];
                const row = this.info_.rows[r];
                const nextRow = this.info_.rows[r+2];

                // Insert checks for your input here!
                if (row.getLastInput() instanceof FlowSocketMeasurable) {
                    this.drawFlowConnection_(row, previousRow, nextRow);
                    this.drawValueInput_(row)
                } else if (row.hasJaggedEdge) {
                    this.drawJaggedEdge_(row);
                } else if (row.hasStatement) {
                    this.drawStatementInput_(row);
                } else if (row.hasExternalInput) {
                    this.drawValueInput_(row);
                } else {
                    this.drawRightSideRow_(row);
                }
            }
            this.drawBottom_();
            this.drawLeft_();
        } else {
            super.drawOutline_();
        }
    }

    drawConnectionHighlightPath(measurable) {
        if (measurable instanceof FlowSocketMeasurable) {
            return Blockly.blockRendering.Drawer.prototype
                .drawConnectionHighlightPath.call(this, measurable);
        }
        return super.drawConnectionHighlightPath(measurable);
    }

    drawFlowConnection_(row, previousRow, nextRow) {
        console.log(row, (previousRow === this.info_.topRow), (nextRow === this.info_.bottomRow));

    }
}