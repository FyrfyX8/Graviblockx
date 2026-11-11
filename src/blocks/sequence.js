/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';

function isInsideSequenceIfTrue(block) {
    let current = block;

    while (current) {
        if (current.type === "sequence_if_true") {
            return true;
        }

        const parentConnection =
            current.outputConnection?.targetConnection;

        if (!parentConnection) {
            return false;
        }

        current = parentConnection.getSourceBlock();
    }

    return false;
}

export const ejectInvalidSignalBlock = (workspace, event) => {
    if (event.type !== Blockly.Events.BLOCK_MOVE) return;

    if (workspace.isDragging()) return;

    const signalBlocks = workspace.getBlocksByType(
        "signal_sequence_signal",
        false
    );

    for (const block of signalBlocks) {
        if (!isInsideSequenceIfTrue(block)) {
            const parentConnection = block.outputConnection?.targetConnection;

            if (parentConnection) {
                parentConnection.disconnect();
            }
        }
    }
};

export class SequenceConnectionChecker extends Blockly.ConnectionChecker {

    doTypeChecks(a, b) {
        const aCheck = a.getCheck();
        const bCheck = b.getCheck();

        const blockA = a.getSourceBlock();
        const blockB = b.getSourceBlock();

        // Sequence-Verbindungen dürfen nur untereinander verbunden werden.
        if (
            aCheck?.includes("GTsequence") ||
            bCheck?.includes("GTsequence")
        ) {
            return (
                aCheck?.includes("GTsequence") &&
                bCheck?.includes("GTsequence")
            );
        }

        // Signal-Sequence darf nur innerhalb einer sequence_if_true-
        // CONDITION-Verbindung verwendet werden.
        if (
            blockA.type === "signal_sequence_signal" ||
            blockB.type === "signal_sequence_signal"
        ) {
            const signalBlock =
                blockA.type === "signal_sequence_signal" ? blockA : blockB;

            const otherConnection =
                signalBlock === blockA ? b : a;

            // Verbindung zum Signalblock muss zunächst typkompatibel sein.
            if (!super.doTypeChecks(a, b)) {
                return false;
            }

            // Prüfen, ob die Verbindungskette irgendwann
            // bei sequence_if_true.CONDITION endet.
            let currentBlock = otherConnection.getSourceBlock();

            while (currentBlock) {
                if (currentBlock.type === "sequence_if_true") {
                    return true;
                }

                const parentConnection =
                    currentBlock.outputConnection?.targetConnection;

                if (!parentConnection) {
                    return false;
                }

                currentBlock = parentConnection.getSourceBlock();
            }

            return false;
        }

        return super.doTypeChecks(a, b);
    }
}

const sequenceCheck = {
    type: 'sequence_check',
    style: 'sequence_blocks',
    message0: 'if signal sequence %1 %2 do %3',
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
        {
            type: 'input_statement',
            name: 'SEQUENCE_NEXT',
            check: 'GTsequence',
        },
        {
            type: 'input_statement',
            name: 'DO',
            check: null,
        },
    ],
    previousStatement: null,
    nextStatement: null,
    mutator: 'controls_if_mutator',
    tooltip: '',
    helpUrl: '',
};


const sequenceNext = {
    type: 'sequence_next',
    style: "sequence_blocks",
    message0: 'next %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        },
    ],
    inputsInline : true,
    previousStatement: 'GTsequence',
    nextStatement: 'GTsequence',
    tooltip: '',
    helpUrl: '',
}

const sequenceNot = {
    type: 'sequence_not',
    style: "sequence_blocks",
    message0: 'not %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        },
    ],
    inputsInline : true,
    previousStatement: 'GTsequence',
    nextStatement: 'GTsequence',
    tooltip: '',
    helpUrl: '',
}

const sequenceSkip = {
    type: 'sequence_skip',
    style: "sequence_blocks",
    message0: 'skip %1',
    args0: [
        {
            type: 'input_dummy',
            name: 'Dummy',
        },
    ],
    inputsInline : true,
    previousStatement: 'GTsequence',
    nextStatement: 'GTsequence',
    tooltip: '',
    helpUrl: '',
}

const sequenceIfTrue = {
    type: 'sequence_if_true',
    style: "sequence_blocks",
    message0: 'if %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'Boolean',
        },
    ],
    inputsInline : true,
    previousStatement: 'GTsequence',
    nextStatement: 'GTsequence',
    tooltip: '',
    helpUrl: '',
}

const signalSequenceSignal = {
    type: 'signal_sequence_signal',
    style: "sequence_blocks",
    message0: 'sequence signal %1',
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    inputsInline : true,
    output: 'GTsignal',
    tooltip: '',
    helpUrl: '',
}


export const sequenceBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    sequenceCheck,
    sequenceNext,
    sequenceNot,
    sequenceSkip,
    sequenceIfTrue,
    signalSequenceSignal,
]);
