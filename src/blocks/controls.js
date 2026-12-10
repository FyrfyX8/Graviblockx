/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';
import {Extensions} from "blockly";

const controlsMatch = {
    type: 'controls_match',
    style: 'logic_blocks',
    message0: 'match %1\n',
    args0: [
        {
            type: 'input_value',
            name: 'MATCH',
        }
    ],
    mutator: 'controls_match_mutator',
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const controlsMatchMatch = {
    type: 'controls_match_match',
    style: 'logic_blocks',
    extensions: ['non_duplicatable_extension'],
    message0: 'match',
    enableContextMenu: false,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const controlsMatchCase = {
    type: 'controls_match_case',
    style: 'logic_blocks',
    message0: 'case %1 %2',
    args0: [
        {
            type: 'input_dummy',
        },
        {
            type: 'input_value',
            name: 'IF',
            check: 'ControlsMatchIf'
        },
    ],
    enableContextMenu: false,
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const controlsMatchIf = {
    type: 'controls_match_if',
    style: 'logic_blocks',
    message0: 'if',
    enableContextMenu: false,
    output: 'ControlsMatchIf',
    tooltip: '',
    helpUrl: '',
}

const controlsMatchDefault = {
    type: 'controls_match_default',
    style: 'logic_blocks',
    message0: 'default',
    enableContextMenu: false,
    previousStatement: null,
    tooltip: '',
    helpUrl: '',
}

const CONTROLS_MATCH_MUTATOR_MIXIN = {
    caseCount_: 0,
    ifPositions_: [],
    defaultCount_: 0,

    /**
     * Returns the state of this block as a JSON serializable object.
     *
     * @returns The state of this block, ie the else if count and else state.
     */
    saveExtraState: function () {
        if (!this.caseCount_ && !this.defaultCount_) {
            return null;
        }
        const state = Object.create(null);
        if (this.caseCount_) {
            state['caseCount'] = this.caseCount_;
        }
        if (this.ifPositions_.length > 0) {
            state['ifPositions'] = this.ifPositions_;
        }
        if (this.defaultCount_) {
            state['hasDefault'] = true;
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
        this.caseCount_ = state['caseCount'] || 0;
        this.ifPositions_ = state['ifPositions'] || [];
        this.defaultCount_ = state['hasDefault'] ? 1 : 0;
        this.updateShape_();
    },
    /**
     * Populate the mutator's dialog with this block's components.
     *
     * @param workspace MutatorIcon's workspace.
     * @returns Root block in mutator.
     */
    decompose: function (workspace){
        const containerBlock = workspace.newBlock('controls_match_match');
        containerBlock.initSvg();
        let connection = containerBlock.nextConnection;
        for (let i = 1; i <= this.caseCount_; i++) {
            const caseBlock = workspace.newBlock('controls_match_case');
            caseBlock.initSvg();
            connection.connect(caseBlock.previousConnection);
            if (this.ifPositions_.includes(i)) {
                const ifCaseBlock = workspace.newBlock('controls_match_if');
                ifCaseBlock.initSvg();
                ifCaseBlock.outputConnection.connect(caseBlock.getInput('IF').connection);
            }
            connection = caseBlock.nextConnection;
        }
        if (this.defaultCount_) {
            const defaultBlock = workspace.newBlock('controls_match_default');
            defaultBlock.initSvg();
            connection.connect(defaultBlock.previousConnection);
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
        this.caseCount_ = 0;
        this.ifPositions_ = [];
        this.defaultCount_ = 0;
        // Connections arrays are passed to .reconnectChildBlocks_() which
        // takes 1-based arrays, so are initialised with a dummy value at
        // index 0 for convenience.
        const valueConnections= [null];
        const checkConnections= [null];
        const statementConnections= [null];
        let defaultStatementConnection= null;
        while (clauseBlock) {
            if (clauseBlock.isInsertionMarker()) {
                clauseBlock = clauseBlock.getNextBlock();
                continue;
            }
            switch (clauseBlock.type) {
                case 'controls_match_case':
                    this.caseCount_++;
                    valueConnections.push(
                        clauseBlock.valueConnection_,
                    );
                    statementConnections.push(
                        clauseBlock.statementConnection_,
                    );
                    const savedClauseBlock = clauseBlock;
                    clauseBlock = clauseBlock.getInput('IF').connection.targetBlock()?? clauseBlock
                    if (clauseBlock.type === 'controls_match_if') {
                        this.ifPositions_.push(this.caseCount_)
                        checkConnections.push(clauseBlock.checkConnection_);
                    } else {
                        checkConnections.push(null);
                    }
                    clauseBlock = savedClauseBlock;
                    break;
                case 'controls_match_default':
                    this.defaultCount_++;
                    defaultStatementConnection =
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
            valueConnections,
            checkConnections,
            statementConnections,
            defaultStatementConnection,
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
                case 'controls_match_case': {
                    const inputCase = this.getInput('CASE' + i);
                    const inputDo = this.getInput('DO' + i);
                    clauseBlock.valueConnection_ =
                        inputCase && inputCase.connection.targetConnection;
                    clauseBlock.statementConnection_ =
                        inputDo && inputDo.connection.targetConnection;
                    const ifBlock = clauseBlock
                        .getInput('IF')
                        ?.connection.targetBlock();
                    if (ifBlock?.type === 'controls_match_if') {
                        const inputIf = this.getInput('IF' + i);
                        ifBlock.checkConnection_ =
                            inputIf?.connection.targetConnection;
                    }
                    i++;
                    break;
                }
                case 'controls_match_default': {
                    const inputDo = this.getInput('DEFAULT');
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
        const valueConnections= [null];
        const checkConnections= [null];
        const statementConnections= [null];
        let defaultStatementConnection= null;

        if (this.getInput('DEFAULT')) {
            defaultStatementConnection =
                this.getInput('DEFAULT').connection.targetConnection;
        }
        for (let i = 1; this.getInput('CASE' + i); i++) {
            const inputCase = this.getInput('CASE' + i);
            const inputDo = this.getInput('DO' + i);
            const inputIf = this.getInput('IF' + i);
            valueConnections.push(inputCase.connection.targetConnection);
            statementConnections.push(inputDo.connection.targetConnection);
            if (inputIf) {
                checkConnections.push(inputIf.connection.targetConnection)
            } else {
                checkConnections.push(null);
            }
        }
        this.updateShape_();
        this.reconnectChildBlocks_(
            valueConnections,
            checkConnections,
            statementConnections,
            defaultStatementConnection,
        );
    },
    /**
     * Modify this block to have the correct number of inputs.
     *
     * @internal
     */
    updateShape_: function () {
        // Delete everything.
        if (this.getInput('DEFAULT')) {
            this.removeInput('DEFAULT');
        }
        if (this.getInput('DUMMYDEFAULT')) {
            this.removeInput('DUMMYDEFAULT')
        }
        for (let i = 1; this.getInput('CASE' + i); i++) {
            this.removeInput('CASE' + i);
            this.removeInput('DO' + i);
            if (this.getInput('IF' + i)) {
                this.removeInput('IF' + i);
            }
        }
        // Rebuild block.
        for (let i = 1; i <= this.caseCount_; i++) {
            this.appendValueInput('CASE' + i)
                .appendField('case');
            if (this.ifPositions_.includes(i)) {
                this.appendValueInput('IF' + i)
                    .setCheck('Boolean')
                    .appendField('if');
            }
            this.appendStatementInput('DO' + i);
        }
        if (this.defaultCount_) {
            this.appendDummyInput('DUMMYDEFAULT').appendField('default\n');
            this.appendStatementInput('DEFAULT');
        }
    },
    /**
     * Reconnects child blocks.
     *
     * @param valueConnections 1-based array of value connections for
     *     'case' input.  Value at index [0] ignored.
     * @param checkConnections 1-based array of value connections for
     *     'if' input.  Value at index [0] ignored.
     * @param statementConnections 1-based array of statement
     *     connections for 'do' input.  Value at index [0] ignored.
     * @param defaultStatementConnection Statement connection for 'default' input.
     */
    reconnectChildBlocks_: function (
        valueConnections,
        checkConnections,
        statementConnections,
        defaultStatementConnection,
    ) {
        for (let i = 1; i <= this.caseCount_; i++) {
            valueConnections[i]?.reconnect(this, 'CASE' + i);
            checkConnections[i]?.reconnect(this, 'IF' + i);
            statementConnections[i]?.reconnect(this, 'DO' + i);
        }
        defaultStatementConnection?.reconnect(this, 'DEFAULT');
    },
}

const controlsMatchDefaultHelper = function () {
    this.caseCount_ = 1;
    this.updateShape_();
};

Extensions.registerMutator(
    'controls_match_mutator',
    CONTROLS_MATCH_MUTATOR_MIXIN,
    controlsMatchDefaultHelper,
    ['controls_match_case', 'controls_match_if', 'controls_match_default'],
)

const controlsWaitSec = {
    type: 'controls_wait_s',
    style: 'loop_blocks',
    message0: 'wait for %1s',
    args0: [
        {
            type: 'input_value',
            name: 'TIME',
            check: 'Number',
        },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const controlsWaitMin = {
    type: 'controls_wait_min',
    style: 'loop_blocks',
    message0: 'wait for %1min',
    args0: [
        {
            type: 'input_value',
            name: 'TIME',
            check: 'Number',
        },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const controlsWaitHour = {
    type: 'controls_wait_h',
    style: 'loop_blocks',
    message0: 'wait for %1h',
    args0: [
        {
            type: 'input_value',
            name: 'TIME',
            check: 'Number',
        },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

export const controlsBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    controlsMatch,
    controlsMatchMatch,
    controlsMatchCase,
    controlsMatchIf,
    controlsMatchDefault,
    controlsWaitSec,
    controlsWaitMin,
    controlsWaitHour,
])