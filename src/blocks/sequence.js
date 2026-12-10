/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';
import {Extensions} from "blockly";

function isInsideSequence(block) {
    let current = block;

    while (current) {
        if (current.previousConnection) {
            const previousCheck = current.previousConnection.getCheck();
            if (previousCheck?.includes('GTsequence')) {
                return true;
        }}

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

    let signalBlocks = workspace.getBlocksByType(
        'sequence_signal',
        false
    );

    signalBlocks = signalBlocks.concat(workspace.getBlocksByType(
        'event_signal_received_power_signal',
        false
    ));

    for (const block of signalBlocks) {
        if ((!isInsideSequence(block) && block.type === 'sequence_signal') ||
            (isInsideSequence(block) && block.type === 'event_signal_received_power_signal')) {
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
            aCheck?.includes('GTsequence') ||
            bCheck?.includes('GTsequence')
        ) {
            return (
                aCheck?.includes('GTsequence') &&
                bCheck?.includes('GTsequence')
            );
        }

        // signal_sequence_signal can only be placed inside sequence blocks
        if (
            blockA.type === 'sequence_signal' ||
            blockB.type === 'sequence_signal'
        ) {
            const signalBlock =
                blockA.type === 'sequence_signal' ? blockA : blockB;

            const otherConnection =
                signalBlock === blockA ? b : a;

            // check if it could even connect.
            if (!super.doTypeChecks(a, b)) {
                return false;
            }

            // check if connection is somewhere inside a sequence block
            return isInsideSequence(otherConnection.getSourceBlock());
        }

        if (
            blockA.type === 'event_signal_received_power_signal' ||
            blockB.type === 'event_signal_received_power_signal'
        ) {
            const signalBlock =
                blockA.type === 'event_signal_received_power_signal' ? blockA : blockB;

            const otherConnection =
                signalBlock === blockA ? b : a;

            // check if it could even connect.
            if (!super.doTypeChecks(a, b)) {
                return false;
            }

            // check if connection is somewhere inside a sequence block
            return !isInsideSequence(otherConnection.getSourceBlock());
        }

        return super.doTypeChecks(a, b);
    }
}

const sequenceCheck = {
    type: 'sequence_check',
    style: 'sequence_blocks',
    message0: 'check sequence of signals\ntype: %1 next %2\nif %3 do %4',
    args0: [
        {
            type: 'field_dropdown',
            name: 'TYPE',
            options: [
                [
                    'break',
                    'BREAK'
                ],
                [
                    'continue',
                    'CONTINUE'
                ]
            ]
        },
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal'
        },
        {
            type: 'input_statement',
            name: 'IF',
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
    mutator: 'sequence_check_mutator',
    tooltip: '',
    helpUrl: '',
};

const sequenceCheckIf = {
    type: 'sequence_check_if',
    style: 'sequence_blocks',
    message0: 'if',
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const sequenceCheckElseif = {
    type: 'sequence_check_elseif',
    style: 'sequence_blocks',
    message0: 'else if',
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const sequenceCheckElse = {
    type: 'sequence_check_else',
    style: 'sequence_blocks',
    message0: 'else',
    previousStatement: null,
    tooltip: '',
    helpUrl: '',
};

const SEQUENCE_CHECK_MUTATOR_MIXIN = {
    elseifCount_: 0,
    elseCount_: 0,

    /**
     * Returns the state of this block as a JSON serializable object.
     *
     * @returns The state of this block, ie the else if count and else state.
     */
    saveExtraState: function () {
    if (!this.elseifCount_ && !this.elseCount_) {
        return null;
    }
    const state = Object.create(null);
    if (this.elseifCount_) {
        state['elseIfCount'] = this.elseifCount_;
    }
    if (this.elseCount_) {
        state['hasElse'] = true;
    }
    return state;
    },
    /**
     * Applies the given state to this block.
     *
     * @param state The state to apply to this block, ie the else if count
     and
     *     else state.
     */
    loadExtraState: function (state) {
        this.elseifCount_ = state['elseIfCount'] || 0;
        this.elseCount_ = state['hasElse'] ? 1 : 0;
        this.updateShape_();
    },
    /**
     * Populate the mutator's dialog with this block's components.
     *
     * @param workspace MutatorIcon's workspace.
     * @returns Root block in mutator.
     */
    decompose: function (workspace){
    const containerBlock = workspace.newBlock('sequence_check_if');
    containerBlock.initSvg();
    let connection = containerBlock.nextConnection;
    for (let i = 1; i <= this.elseifCount_; i++) {
        const elseifBlock = workspace.newBlock('sequence_check_elseif');
        elseifBlock.initSvg();
        connection.connect(elseifBlock.previousConnection);
        connection = elseifBlock.nextConnection;
    }
    if (this.elseCount_) {
        const elseBlock = workspace.newBlock('sequence_check_else');
        elseBlock.initSvg();
        connection.connect(elseBlock.previousConnection);
    }
    return containerBlock;
    },
    /**
     * Reconfigure this block based on the mutator dialog's components.
     *
     * @param containerBlock Root block in mutator.
     */
    compose: function (containerBlock) {
        let clauseBlock =
            containerBlock.nextConnection.targetBlock();
        // Count number of inputs.
        this.elseifCount_ = 0;
        this.elseCount_ = 0;
        // Connections arrays are passed to .reconnectChildBlocks_() which
        // takes 1-based arrays, so are initialised with a dummy value at
        // index 0 for convenience.
        const sequenceConnections= [null];
        const statementConnections= [null];
        let elseStatementConnection= null;
        while (clauseBlock) {
            if (clauseBlock.isInsertionMarker()) {
                clauseBlock = clauseBlock.getNextBlock();
                continue;
            }
            switch (clauseBlock.type) {
                case 'sequence_check_elseif':
                    this.elseifCount_++;
                    sequenceConnections.push(
                        clauseBlock.sequenceConnection_,
                );
                    statementConnections.push(
                        clauseBlock.statementConnection_,
                );
                    break;
                case 'sequence_check_else':
                    this.elseCount_++;
                    elseStatementConnection =
                        clauseBlock.statementConnection_;
                    break;
                default:
                    throw TypeError('Unknown block type: ' + clauseBlock.type);
            }
            clauseBlock = clauseBlock.getNextBlock();
        }
        this.updateShape_();
        // Reconnect any child blocks.
        this.reconnectChildBlocks_(
            sequenceConnections,
            statementConnections,
            elseStatementConnection,
        );
    },
    /**
     * Store pointers to any connected child blocks.
     *
     * @param containerBlock Root block in mutator.
     */
    saveConnections: function (containerBlock) {
        let clauseBlock =
            containerBlock.nextConnection.targetBlock();
        let i = 1;
        while (clauseBlock) {
            if (clauseBlock.isInsertionMarker()) {
                clauseBlock = clauseBlock.getNextBlock();
                continue;
            }
            switch (clauseBlock.type) {
                case 'sequence_check_elseif': {
                    const inputIf = this.getInput('IF' + i);
                    const inputDo = this.getInput('DO' + i);
                    clauseBlock.sequenceConnection_ =
                        inputIf && inputIf.connection.targetConnection;
                    console.log('clo', clauseBlock.sequenceConnection_)
                    clauseBlock.statementConnection_ =
                        inputDo && inputDo.connection.targetConnection;
                    i++;
                    break;
                }
                case 'sequence_check_else': {
                    const inputDo = this.getInput('ELSE');
                    clauseBlock.statementConnection_ =
                        inputDo && inputDo.connection.targetConnection;
                    break;
                }
                default:
                    throw TypeError('Unknown block type: ' + clauseBlock.type);
            }
            clauseBlock = clauseBlock.getNextBlock();
        }
    },
    /**
     * Reconstructs the block with all child blocks attached.
     */
    rebuildShape_: function () {
        const sequenceConnections= [null];
        const statementConnections= [null];
        let elseStatementConnection= null;

        if (this.getInput('ELSE')) {
            console.log("ekse")
            elseStatementConnection =
                this.getInput('ELSE').connection.targetConnection;
        }
        for (let i = 1; this.getInput('IF' + i); i++) {
            const inputIf = this.getInput('IF' + i);
            const inputDo = this.getInput('DO' + i);
            sequenceConnections.push(inputIf.connection.targetConnection);
            statementConnections.push(inputDo.connection.targetConnection);
        }
        this.updateShape_();
        this.reconnectChildBlocks_(
            sequenceConnections,
            statementConnections,
            elseStatementConnection,
        );
    },
    /**
     * Modify this block to have the correct number of inputs.
     *
     * @internal
     */
    updateShape_: function () {
        // Delete everything.
        if (this.getInput('ELSE')) {
            this.removeInput('ELSE');
        }
        for (let i = 1; this.getInput('IF' + i); i++) {
            this.removeInput('IF' + i);
            this.removeInput('DO' + i);
        }
        // Rebuild block.
        for (let i = 1; i <= this.elseifCount_; i++) {
            this.appendStatementInput('IF' + i)
                .setCheck('GTsequence')
                .appendField('else if');
            this.appendStatementInput('DO' + i).appendField('do');
        }
        if (this.elseCount_) {
            this.appendStatementInput('ELSE').appendField('else')
        }
    },
    /**
     * Reconnects child blocks.
     *
     * @param sequenceConnections 1-based array of value connections for
     *     'if' input.  Value at index [0] ignored.
     * @param statementConnections 1-based array of statement
     *     connections for 'do' input.  Value at index [0] ignored.
     * @param elseStatementConnection Statement connection for else input.
     */
    reconnectChildBlocks_: function (
        sequenceConnections,
        statementConnections,
        elseStatementConnection,
    ) {
        for (let i = 1; i <= this.elseifCount_; i++) {
            sequenceConnections[i]?.reconnect(this, 'IF' + i);
            statementConnections[i]?.reconnect(this, 'DO' + i);
        }
        elseStatementConnection?.reconnect(this, 'ELSE');
    },
}

Extensions.registerMutator(
    'sequence_check_mutator',
    SEQUENCE_CHECK_MUTATOR_MIXIN,
    null,
    ['sequence_check_elseif', "sequence_check_else"],
)


const sequenceThis = {
    type: 'sequence_this',
    style: 'sequence_blocks',
    message0: 'this signal %1',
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
    style: 'sequence_blocks',
    message0: 'not signal %1',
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

const sequenceIfTrue = {
    type: 'sequence_if_true',
    style: 'sequence_blocks',
    message0: 'check if %1 true?',
    args0: [
        {
            type: 'input_value',
            name: 'LAMBDA',
            check: 'Boolean',
        },
    ],
    inputsInline : true,
    previousStatement: 'GTsequence',
    nextStatement: 'GTsequence',
    tooltip: '',
    helpUrl: '',
}

const sequenceSignal = {
    type: 'sequence_signal',
    style: 'sequence_blocks',
    message0: 'sequence signal',
    inputsInline : true,
    output: 'GTsignal',
    tooltip: '',
    helpUrl: '',
}

const sequenceStopAndWait = {
    type: 'sequence_stop_and_wait',
    style: 'sequence_blocks',
    message0: 'stop and wait until %1 received',
    args0:[
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        }
    ],
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const sequenceWithLock = {
    type: 'sequence_with_lock',
    style: 'sequence_blocks',
    message0: 'acquire lock\ndo %1 release then continue',
    args0:[
        {
            type: 'input_statement',
            name: 'CODE',
        },
    ],
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const sequenceAcquireLock = {
    type: 'sequence_acquire_lock',
    style: 'sequence_blocks',
    message0: 'acquire lock with id %1',
    args0:[
        {
            type: 'input_value',
            name: 'ID',
        },
    ],
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const sequenceReleaseLock = {
    type: 'sequence_release_lock',
    style: 'sequence_blocks',
    message0: 'release lock with id %1',
    args0:[
        {
            type: 'input_value',
            name: 'ID',
        },
    ],
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const sequenceIsLockLocked = {
    type: 'sequence_is_lock_locked',
    style: 'sequence_blocks',
    message0: 'lock %1 locked?',
    args0:[
        {
            type: 'input_value',
            name: 'ID',
        },
    ],
    output: 'Boolean',
    tooltip: '',
    helpUrl: '',
}

export const sequenceBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    sequenceCheck,
    sequenceCheckIf,
    sequenceCheckElseif,
    sequenceCheckElse,
    sequenceThis,
    sequenceNot,
    sequenceIfTrue,
    sequenceSignal,
    sequenceStopAndWait,
    sequenceWithLock,
    sequenceAcquireLock,
    sequenceReleaseLock,
    sequenceIsLockLocked
]);
