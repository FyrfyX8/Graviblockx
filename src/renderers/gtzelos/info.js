import * as Blockly from 'blockly';

const Types = Blockly.blockRendering.Types


export class RenderInfo extends Blockly.zelos.RenderInfo {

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

                console.log(height, factor);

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