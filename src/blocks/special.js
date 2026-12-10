/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';
import '../fields/code_editor_input';
import {Extensions} from 'blockly';
import {insertCode} from '../generators/python/python'

const specialCustomImports = {
    type: 'special_custom_imports',
    style: "special_blocks",
    message0: 'import these:',
    mutator: 'special_custom_imports_mutator',
    tooltip: '',
    helpUrl: '',
};

const specialCustomImportsContainer = {
    type: 'special_custom_imports_container',
    style: "special_blocks",
    message0: 'imports\n%1',
    args0: [
        {
            type: 'input_statement',
            name: 'IMPORTS',
        },
    ],
    tooltip: '',
    helpUrl: '',
}

const specialCustomImportsImport = {
    type: 'special_custom_imports_import',
    style: "special_blocks",
    message0: 'import %1 %2',
    args0: [
        {
            type: 'input_dummy',
        },
        {
            type: 'input_value',
            name: 'AS',
            check: 'SpecialImportAs'
        },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}
const specialCustomImportsFromImport = {
    type: 'special_custom_imports_from_import',
    style: "special_blocks",
    message0: 'from import %1 %2',
    args0: [
        {
            type: 'input_dummy',
        },
        {
            type: 'input_value',
            name: 'AS',
            check: 'SpecialImportAs'
        },
    ],
    inputsInline: true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const specialCustomImportsAs = {
    type: 'special_custom_imports_as',
    style: "special_blocks",
    message0: 'as',
    output: 'SpecialImportAs',
    tooltip: '',
    helpUrl: '',
}

const IMPORT_TYPE = {
    IMPORT: 0,
    FROM_IMPORT: 1,
    IMPORT_AS: 2,
    FROM_IMPORT_AS: 3,
}

const SPECIAL_CUSTOM_IMPORTS_MUTATOR_MIXIN = {
    elements_: [],

    /**
     * Returns the state of this block as a JSON serializable object.
     *
     * @returns The state of this block, ie the list of elements state.
     */
    saveExtraState: function () {
        if (this.elements_.length === 0) {
            return null;
        }

        const state = Object.create(null);
        state['elements'] = this.elements_;

        return state;
    },
    /**
     * Applies the given state to this block.
     *
     * @param state The state to apply to this block, ie the list of elements state.
     */
    loadExtraState: function (state) {
        this.elements_ = state['elements'] || [];

        this.updateShape_();
    },

    /**
     * Populate the mutator's dialog with this block's components.
     *
     * @param workspace MutatorIcon's workspace.
     * @returns Root block in mutator.
     */
    decompose: function (workspace) {
        const containerBlock = workspace.newBlock('special_custom_imports_container');
        containerBlock.initSvg();
        let connection = containerBlock.getInput('IMPORTS').connection;
        for (let element of this.elements_) {
            switch (element) {
                // case import.
                case IMPORT_TYPE.IMPORT:
                    const importBlock = workspace.newBlock(
                        'special_custom_imports_import'
                    );
                    importBlock.initSvg();
                    connection?.connect(importBlock.previousConnection);
                    connection = importBlock.nextConnection;
                    break
                // case from import.
                case IMPORT_TYPE.FROM_IMPORT:
                    const fromImportBlock = workspace.newBlock(
                        'special_custom_imports_from_import'
                    );
                    fromImportBlock.initSvg();
                    connection?.connect(fromImportBlock.previousConnection);
                    connection = fromImportBlock.nextConnection;
                    break
                // case import as.
                case IMPORT_TYPE.IMPORT_AS:
                    const importAs_ImportBlock = workspace.newBlock(
                        'special_custom_imports_import'
                    );
                    const importAs_AsBlock = workspace.newBlock(
                        'special_custom_imports_as'
                    );
                    importAs_ImportBlock.initSvg();
                    importAs_AsBlock.initSvg();
                    connection.connect(importAs_ImportBlock.previousConnection);
                    importAs_ImportBlock.getInput("AS").connection.connect(
                        importAs_AsBlock.outputConnection
                    );
                    connection = importAs_ImportBlock.nextConnection;
                    break
                // case from import as.
                case IMPORT_TYPE.FROM_IMPORT_AS:
                    const fromImportAs_FromImportBlock = workspace.newBlock(
                        'special_custom_imports_from_import'
                    );
                    const fromImportAs_AsBlock = workspace.newBlock(
                        'special_custom_imports_as'
                    );
                    fromImportAs_FromImportBlock.initSvg();
                    fromImportAs_AsBlock.initSvg();
                    connection.connect(fromImportAs_FromImportBlock.previousConnection);
                    fromImportAs_FromImportBlock.getInput("AS").connection.connect(
                        fromImportAs_AsBlock.outputConnection
                    );
                    connection = fromImportAs_FromImportBlock.nextConnection;
                    break
            }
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
            containerBlock.getInput('IMPORTS').connection?.targetBlock();
        // push elements
        this.elements_ = [];
        // Value arrays are passed to .reconnectChildBlocks_() which
        // takes 1-based arrays, so are initialized with a dummy value at
        // index 0 for convenience.
        // if an import has no from or as, a dummy value is inserted
        const importValues = [null];
        const fromValues = [null];
        const asValues = [null];
        while (clauseBlock) {
            if (clauseBlock.isInsertionMarker()) {
                clauseBlock = clauseBlock.getNextBlock();
                continue;
            }
            const asBlock = clauseBlock.getInput('AS').connection.targetBlock();
            switch (clauseBlock.type) {
                case 'special_custom_imports_import':
                    fromValues.push(null);
                    importValues.push(clauseBlock.importValue_);
                    if (asBlock?.type === 'special_custom_imports_as') {
                        this.elements_.push(IMPORT_TYPE.IMPORT_AS);
                        asValues.push(asBlock.asValue_);
                    } else {
                        this.elements_.push(IMPORT_TYPE.IMPORT);
                        asValues.push(null);
                    }
                    break
                case 'special_custom_imports_from_import':
                    fromValues.push(clauseBlock.fromValue_)
                    importValues.push(clauseBlock.importValue_)
                    if (asBlock?.type === 'special_custom_imports_as') {
                        this.elements_.push(IMPORT_TYPE.FROM_IMPORT_AS);
                        asValues.push(asBlock.asValue_);
                    } else {
                        this.elements_.push(IMPORT_TYPE.FROM_IMPORT);
                        asValues.push(null);
                    }
                    break
                default:
                    throw TypeError('Unknown block type: ' + clauseBlock.type);
            }
            clauseBlock = clauseBlock.getNextBlock();
        }
        this.updateShape_();
        // Reconnect any child blocks.
        this.reconnectChildBlocks_(
            importValues,
            fromValues,
            asValues,
        );
    },
    /**
     * Store pointers to any connected child blocks.
     *
     * @param containerBlock Root block in mutator.
     */
    saveConnections: function (containerBlock) {
        if (!containerBlock) return;
        let clauseBlock =
            containerBlock.getInput('IMPORTS').connection?.targetBlock();
        let i = 0
        while (clauseBlock) {
            if (clauseBlock.isInsertionMarker()) {
                clauseBlock = clauseBlock.getNextBlock();
                continue;
            }
            const asBlock = clauseBlock.getInput('AS').connection.targetBlock();
            i++;
            clauseBlock.importValue_ = this.getFieldValue('IMPORT' + i);
            clauseBlock.fromValue_ = this.getFieldValue('FROM' + i);
            if (asBlock) {
                asBlock.asValue_ = this.getFieldValue('AS' + i);
            }
            clauseBlock = clauseBlock.getNextBlock();
        }
    },

    /**
     * Reconstructs the block with all child blocks attached.
     */
    rebuildShape_: function () {
        const importValues = [null];
        const fromValues = [null];
        const asValues = [null];
        for (let i = 1; this.getFieldValue('IMPORT' + i); i++) {
            const valueImport = this.getFieldValue('IMPORT' + i);
            const valueFrom = this.getFieldValue('FROM' + i);
            const valueAS = this.getFieldValue('AS' + i);
            importValues.push(valueImport);
            fromValues.push(valueFrom || null);
            asValues.push(valueAS || null);
        }
        this.updateShape_();
        // Reconnect any child blocks.
        this.reconnectChildBlocks_(
            importValues,
            fromValues,
            asValues,
        );
    },

    /**
     * Modify this block to have the correct number of inputs.
     *
     * @internal
     */
    updateShape_: function () {
        // Delete everything.
        for (const input of [...this.inputList]) {
            if (input.name.startsWith('DUMMY')) {
                this.removeInput(input.name);
            }
        }
        let i = 0
        // Rebuild Block
        for (let element of this.elements_) {
            i++
            switch (element) {
                case IMPORT_TYPE.IMPORT:
                    this.appendDummyInput('DUMMY' + i)
                        .appendField('import')
                        .appendField(new Blockly.FieldTextInput('module'), 'IMPORT' + i);
                    break;
                case IMPORT_TYPE.FROM_IMPORT:
                    this.appendDummyInput('DUMMY' + i)
                        .appendField('from')
                        .appendField(new Blockly.FieldTextInput(''), 'FROM' + i)
                        .appendField('import')
                        .appendField(new Blockly.FieldTextInput(''), 'IMPORT' + i);
                    break
                case IMPORT_TYPE.IMPORT_AS:
                    this.appendDummyInput('DUMMY' + i)
                        .appendField('import')
                        .appendField(new Blockly.FieldTextInput(''), 'IMPORT' + i)
                        .appendField('as')
                        .appendField(new Blockly.FieldTextInput(''), 'AS' + i);
                    break;
                case IMPORT_TYPE.FROM_IMPORT_AS:
                    this.appendDummyInput('DUMMY' + i)
                        .appendField('from')
                        .appendField(new Blockly.FieldTextInput(''), 'FROM' + i)
                        .appendField('import')
                        .appendField(new Blockly.FieldTextInput(''), 'IMPORT' + i)
                        .appendField('as')
                        .appendField(new Blockly.FieldTextInput(''), 'AS' + i);
                    break
            }
        }
    },
    /**
     * Reconnects child blocks.
     *
     * @param importValues 1-based array of value connections for
     *     'if' input.  Value at index [0] ignored.
     * @param fromValues 1-based array of statement
     *     connections for 'do' input.  Value at index [0] ignored.
     * @param asValues Statement connection for else input.
     */
    reconnectChildBlocks_: function (
        importValues,
        fromValues,
        asValues,
    ) {
        let i = 0;
        for (let element of this.elements_) {
            i++
            this.setFieldValue(
                importValues[i] ?? '',
                'IMPORT' + i
            );
            if (this.getField('FROM' + i)) {
                this.setFieldValue(
                    fromValues[i] ?? '',
                    'FROM' + i
                );
            }
            if (this.getField('AS' + i)) {
                this.setFieldValue(
                    asValues[i] ?? '',
                    'AS' + i
                );
            }
        }
    },
}

const specialCustomImportsDefaultHelper = function () {
    this.elements_ = [0];
    this.updateShape_();
    this.setFieldValue('module', 'IMPORT1')
};

Extensions.registerMutator(
    'special_custom_imports_mutator',
    SPECIAL_CUSTOM_IMPORTS_MUTATOR_MIXIN,
    specialCustomImportsDefaultHelper,
    ['special_custom_imports_import', 'special_custom_imports_from_import', 'special_custom_imports_as'],
);

const specialCustomCodeStatement = {
    type: 'special_custom_code_statement',
    style: "special_blocks",
    message0: 'code %1',
    args0: [
        {
            type: 'field_code_editor',
            name: 'CODE',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

const specialCustomCodeValue = {
    type: 'special_custom_code_value',
    style: "special_blocks",
    message0: 'code %1',
    args0: [
        {
            type: 'field_code_editor',
            name: 'CODE',
        },
    ],
    inputsInline : true,
    output: null,
    tooltip: '',
    helpUrl: '',
};

function specialInjectDropdownHelper() {
    const options = [];
    Object.entries(insertCode).forEach(([key, value]) => options.push([key, key.toUpperCase()]));
    return options;
}

const specialInject = {
    type: 'special_inject',
    style: "special_blocks",
    extensions: ['init_hat_cap', 'update_hat_cap', 'special_inject_index_selector'],
    message0: 'inject %1',
    args0: [
        {
            type: 'field_dropdown',
            name: 'INJECT',
            options: specialInjectDropdownHelper(),
        },
    ],
    inputsInline : true,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};

Blockly.Extensions.register('special_inject_index_selector', function () {
    const addIndexField = function (dropdownValue) {
        const block = this.getSourceBlock()
        if (block.getInput('INDEX_SELECTOR')) {
            block.removeInput('INDEX_SELECTOR')
        }
        const indexField = {
            FIRST: null,
            INDEX: new Blockly.FieldNumber(1),
            LAST: null,
        }
        const field = indexField[dropdownValue];

        block.appendDummyInput('INDEX_SELECTOR').appendField(field, 'INDEX');
    }

    const dropdownOptions = [
        ['first', 'FIRST'],
        ['index', 'INDEX'],
        ['last', 'LAST'],
    ]

    this.appendDummyInput().appendField('order').appendField(
        new Blockly.FieldDropdown(dropdownOptions, addIndexField),
        'ORDER'
    )
});

const specialLog = {
    type: 'special_log',
    style: "special_blocks",
    message0: 'log this %1 as %2',
    args0: [
        {
            type: 'input_value',
            name: 'MESSAGE',
        },
        {
            type: 'field_dropdown',
            name: 'LEVEL',
            options: [
                [
                    'info',
                    'INFO',
                ],
                [
                    'warning',
                    'WARNING',
                ],
                [
                    'error',
                    'ERROR',
                ]
            ],
        },
    ],
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
};



export const specialBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    specialCustomImports,
    specialCustomImportsContainer,
    specialCustomImportsImport,
    specialCustomImportsFromImport,
    specialCustomImportsAs,
    specialCustomCodeStatement,
    specialCustomCodeValue,
    specialInject,
    specialLog,
]);
