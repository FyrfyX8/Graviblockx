import * as Blockly from 'blockly';
import {ConnectionType} from "blockly";
import {FlowHandleMeasurable} from "./measurables/flow_handle";
import {FlowHandle} from "../../input/flow_handle";


const svgPaths = Blockly.utils.svgPaths


export class ConstantProvider extends Blockly.zelos.ConstantProvider {

    SHAPES = {
        HEXAGONAL: 1,
        ROUND: 2,
        SQUARE: 3,
        ASKEW: 4,
        PUZZLE: 5,
        NOTCH: 6,
        ARROW: 7,
        POINTER: 8,
        SEMICIRCLE: 9,
    }

    /**
     * Map of output/input shapes and the amount they should cause a block to be
     * padded. Outer key is the outer shape, inner key is the inner shape.
     * When a block with the outer shape contains an input block with the inner
     * shape on its left or right edge, the block elements are aligned such that
     * the padding specified is reached.
     */
    SHAPE_IN_SHAPE_PADDING = {
        1: {
            // Outer shape: hexagon.
            0: 5 * this.GRID_UNIT, // Field in hexagon.
            1: 2 * this.GRID_UNIT, // Hexagon in hexagon.
            2: 5 * this.GRID_UNIT, // Round in hexagon.
            3: 5 * this.GRID_UNIT, // Square in hexagon.
            4: 3 * this.GRID_UNIT, // Askew in hexagon.
        },
        2: {
            // Outer shape: round.
            0: 3 * this.GRID_UNIT, // Field in round.
            1: 3 * this.GRID_UNIT, // Hexagon in round.
            2: 1 * this.GRID_UNIT, // Round in round.
            3: 4 * this.GRID_UNIT, // Square in round.
            4: 3 * this.GRID_UNIT, // Askew in round
        },
        3: {
            // Outer shape: square.
            0: 2 * this.GRID_UNIT, // Field in square.
            1: 2 * this.GRID_UNIT, // Hexagon in square.
            2: 2 * this.GRID_UNIT, // Round in square.
            3: 2 * this.GRID_UNIT, // Square in square.
            4: 3 * this.GRID_UNIT, // Askew in square.
        },
        4: {
            // Outer shape: askew.
            0: 6 * this.GRID_UNIT, // Field in askew.
            1: 6 * this.GRID_UNIT, // Hexagon in askew.
            2: 6 * this.GRID_UNIT, // Round in askew.
            3: 6 * this.GRID_UNIT, // Square in askew.
            4: 3 * this.GRID_UNIT, // Askew in askew.
        },
    };

    /**
     * Map input shapes and the factor by which the padding gets increased, when the
     * block is too big, specifically used for Round and Square in askew
     */
    SHAPE_EXTRA_PADDING_FACTOR = {
        0: 1, // Field
        1: 1, // Hexagon
        2: 1.6, // Round
        3: 1.8, // Square
        4: 1, // Askew
    }

    BLOCK_EXTRA_SPACER_TOP_ROW_HEIGHT = {
        'special_custom_imports_as' : 4,
    }

    BLOCK_EXTRA_SPACER_BOTTOM_ROW_HEIGHT = {
        'special_custom_imports_as' : 4,
    }

    ALLOWED_CHECKS_EXTERNAL_INPUT_SHAPES = [
        'SpecialImportAs',
    ]

    init() {
        super.init();

        this.TAB_OFFSET_FROM_TOP = 12

        this.ASKEW = this.makeAskew()
        this.ARROW = this.makeArrow();
        this.SEMICIRCLE = this.makeSemicircle()
        this.POINTER = this.makePointer()
    }

    makeAskew() {
        const maxWidth = this.MAX_DYNAMIC_CONNECTION_SHAPE_WIDTH

        function makeMainPath(height, up, right) {
            const halfHeight = height / 3;
            const width = halfHeight > maxWidth ? maxWidth : halfHeight;
            const forward = up ? -1 : 1;
            const direction = right ? -1 : 1;
            const dy = (forward * height);
            return (
                Blockly.utils.svgPaths.lineTo(-direction * width, dy) +
                Blockly.utils.svgPaths.lineTo(direction * width,0)
            );
        }



        return {
            type: this.SHAPES.ASKEW,
            isDynamic: true,
            width : (height) => {
                const halfHeight = height / 2;
                return halfHeight > maxWidth ? maxWidth : halfHeight;
            },
            height : (height) => height,
            connectionOffsetY: (connectionHeight) => connectionHeight / 2,
            connectionOffsetX: (connectionWidth) => -connectionWidth,
            pathDown : (height) => makeMainPath(height, false, false),
            pathUp : (height) => makeMainPath(height, true, false),
            pathRightDown : (height) => makeMainPath(height, false, true),
            pathRightUp : (height) => makeMainPath(height, true, true),
        };
    }

    makeArrow() {
        const width = this.NOTCH_WIDTH;
        const height = this.NOTCH_HEIGHT;

        const ratio = 8.5;
        const total = 10;

        const slopeWidth = width / total * ratio;
        const wallWidth = width - slopeWidth;

        const curveRadius = wallWidth / 2;
        const slopeCurveRadius = curveRadius * 5;
        const wallMiddleHeight = height - 2 * curveRadius;

        const slopeCurveCenterVerticalDistance = height - 2 * slopeCurveRadius;
        const slopeCurveCenterDirectDistance = Math.sqrt(slopeCurveCenterVerticalDistance ** 2 + slopeWidth ** 2);
        const slopeAngle = Math.atan2(slopeCurveCenterVerticalDistance, slopeWidth) +
            Math.asin((2 * slopeCurveRadius) / slopeCurveCenterDirectDistance);

        const slopeCurveWidth = slopeCurveRadius * Math.sin(slopeAngle);
        const slopeCurveHeight = slopeCurveRadius * (1 - Math.cos(slopeAngle));
        const slopeMiddleWidth = slopeWidth - 2 * slopeCurveWidth;
        const slopeMiddleHeight = height - 2 * slopeCurveHeight;

        /**
         * Make the main path for the arrow.
         *
         * @param right Direction multiplier to apply to horizontal offsets along the
         *     path. Either 1 or -1.
         * @param mirrored Defaults to false, set true to get this shape horizontally
         *     mirrored
         * @returns A path fragment describing arrow.
         */
        function makeMainPath(right, mirrored = false) {
            const dir = right ? -1 : 1;
            const flip = mirrored ? -1 : 1;

            const path = [
                svgPaths.curve('c',  [
                    svgPaths.point((dir * curveRadius) / 2 , 0),
                    svgPaths.point((dir * curveRadius), dir * flip * curveRadius / 2),
                    svgPaths.point(dir * curveRadius, dir * flip * curveRadius),
                ]) +
                svgPaths.lineOnAxis("v", dir * flip * wallMiddleHeight) +
                svgPaths.curve('c',  [
                    svgPaths.point(0, dir * flip * curveRadius / 2),
                    svgPaths.point(dir * curveRadius / 2, dir * flip * curveRadius),
                    svgPaths.point(dir * curveRadius, dir * flip * curveRadius),
                ]),
                svgPaths.curve('c',  [
                    svgPaths.point((dir * slopeCurveWidth) / 2 , 0),
                    svgPaths.point(dir * slopeCurveWidth * 3 / 4, -dir * flip * slopeCurveHeight / 2),
                    svgPaths.point(dir * slopeCurveWidth, -dir * flip * slopeCurveHeight),
                ]) +
                svgPaths.line([svgPaths.point(dir * slopeMiddleWidth, -dir * flip * slopeMiddleHeight)]) +
                svgPaths.curve('c',  [
                    svgPaths.point(dir * slopeCurveWidth / 4, -dir * flip * slopeCurveHeight / 2),
                    svgPaths.point(dir * slopeCurveWidth / 2, -dir * flip * slopeCurveHeight),
                    svgPaths.point(dir * slopeCurveWidth, -dir * flip * slopeCurveHeight),
                ]),
            ];
            if (dir * flip === 1) return path.join();
            if (dir * flip === -1) return path.reverse().join();
        }



        const pathLeft = makeMainPath(false);
        const pathRight = makeMainPath(true);

        return {
            type: this.SHAPES.NOTCH,
            width,
            height,
            pathLeft,
            pathRight,
        };
    }

    makePointer() {
        const height = this.TAB_HEIGHT
        const width = this.TAB_WIDTH

        const curveHeight = height / 5;

        const halfWidth = width / 2;
        const quarterWidth = halfWidth / 2;

        /**
         * Make the main path for the pointer
         *
         * @param up True if the path should be drawn from bottom to top, false
         *     otherwise.
         * @returns A path fragment describing a puzzle tab.
         */
        function makeMainPath(up) {
            const dir= up ? -1 : 1;
            return (
                Blockly.utils.svgPaths.curve('c', [
                    Blockly.utils.svgPaths.point(0,(dir * curveHeight) / 2),
                    Blockly.utils.svgPaths.point(-quarterWidth / 2,(dir * curveHeight * 3) / 4),
                    Blockly.utils.svgPaths.point(-quarterWidth,dir * curveHeight),
                ]) +
                Blockly.utils.svgPaths.line([Blockly.utils.svgPaths.point(-halfWidth, dir * curveHeight)]) +
                Blockly.utils.svgPaths.curve('c', [
                    Blockly.utils.svgPaths.point(-quarterWidth / 2,(dir * curveHeight) / 4),
                    Blockly.utils.svgPaths.point(-quarterWidth, (dir * curveHeight) / 2),
                    Blockly.utils.svgPaths.point(0,dir * curveHeight),
                ]) +
                Blockly.utils.svgPaths.line([Blockly.utils.svgPaths.point(halfWidth,dir * curveHeight)]) +
                Blockly.utils.svgPaths.curve('c', [
                    Blockly.utils.svgPaths.point((quarterWidth / 2),(dir * curveHeight) / 4),
                    Blockly.utils.svgPaths.point(quarterWidth,(dir * curveHeight) / 2),
                    Blockly.utils.svgPaths.point(quarterWidth, dir * curveHeight),
                ])
            );
        }

        const pathUp = makeMainPath(true);
        const pathDown = makeMainPath(false);

        return {
            type: this.SHAPES.PUZZLE,
            width,
            height,
            pathDown,
            pathUp,
        };
    }

    makeSemicircle() {
        const height = 60
        const radius = height / 2;

        function makeMainPath(up) {
            const forward = up ? -1 : 1;
            const flag = up ? '0 0,0' : '0 0,1';

            return Blockly.utils.svgPaths.arc(
                'a',
                flag,
                radius,
                Blockly.utils.svgPaths.point(0, height * forward)
            )
        }

        const pathDown = makeMainPath(false);
        const pathUp = makeMainPath(true);

        return {
            type: this.SHAPES.SEMICIRCLE,
            width: radius,
            height,
            pathDown,
            pathUp,
        }
    }

    shapeFor(connection) {
        const checks = connection.getCheck();
        const parentInput = connection.getParentInput();
        if (parentInput instanceof FlowHandle) {
            return this.SEMICIRCLE
        }
        switch (connection.type) {
            case ConnectionType.INPUT_VALUE:
            case ConnectionType.OUTPUT_VALUE:

                if (checks?.includes('GTsignal')) {
                    return this.ASKEW;
                }

                if (checks?.includes('Array')) {
                    return this.SQUARED;
                }

                if (checks?.includes('SpecialImportAs')) {
                    return this.POINTER;
                }

                return super.shapeFor(connection);

            case ConnectionType.PREVIOUS_STATEMENT:
            case ConnectionType.NEXT_STATEMENT:
                if (checks?.includes('GTsequence')) {
                    return this.ARROW;
                }

                return super.shapeFor(connection);
        }
    }
}
