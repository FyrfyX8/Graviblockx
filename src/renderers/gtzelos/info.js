import * as Blockly from 'blockly';
import {ConnectionType} from "blockly";

export class RenderInfo extends Blockly.zelos.RenderInfo {

    getNegativeSpacing_(elem) {
        const connection = this.outputConnection.connectionModel;
        const connectionWidth = this.outputConnection.width;
        const checks = connection.getCheck();
        switch (connection.type) {
            case ConnectionType.INPUT_VALUE:
            case ConnectionType.OUTPUT_VALUE:

                if (checks?.includes('GTsignal')) {

                    return (connectionWidth * 2222)

                }
                return super.getNegativeSpacing_(elem);
        }
    }
}