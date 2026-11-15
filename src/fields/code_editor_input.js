import * as Blockly from 'blockly'

import { EditorView, keymap } from '@codemirror/view';
import { python } from '@codemirror/lang-python';
import { indentWithTab } from '@codemirror/commands';
import { syntaxHighlighting, defaultHighlightStyle } from '@codemirror/language';
import {Grid} from "blockly";

const EDITOR_WIDTH = 300;
const PADDING = 8;
const MIN_EDITOR_HEIGHT = 50;
const LINE_HEIGHT = 42;


class FieldCodeEditor extends Blockly.Field {
    constructor(value, validator) {
        super(value, validator);

        this.editorHeight = MIN_EDITOR_HEIGHT;
        this.SERIALIZABLE = true;
        this.foreignObject = null;
        this.editor = null;
        this.container = null;
    }

    static fromJson(options) {
        const value = Blockly.utils.parsing.replaceMessageReferences(
            options['value'],
        );
        return new FieldCodeEditor(value);
    }

    initView() {
        this.foreignObject = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'foreignObject'
        )

        this.foreignObject.setAttribute('width', EDITOR_WIDTH);
        this.foreignObject.setAttribute('height', MIN_EDITOR_HEIGHT);

        this.container = document.createElement('div');
        this.container.className = 'blockly-code-editor';

        this.foreignObject.appendChild(this.container);
        this.fieldGroup_.appendChild(this.foreignObject);

        this.editor = new EditorView({
            doc: this.getValue(),

            extensions: [
                python(),
                keymap.of([indentWithTab]),
                syntaxHighlighting(defaultHighlightStyle),

                EditorView.updateListener.of(update => {
                    if (!update.docChanged) return;

                    this.setValue(update.state.doc.toString());
                    this.getEditorSize();
                }),

            ],

            parent: this.container
        });

        this.editor.dom.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                event.stopPropagation();
            }
        });

        this.updateBorderColor()
    }

    updateBorderColor() {
        const block = this.getSourceBlock();

        this.container.style.borderColor = block.getColourTertiary();
    }

    getEditorSize() {
        if (!this.editor) return;

        this.editor.requestMeasure()

        const lines = this.editor.viewportLineBlocks.length;

        const height = Math.max(
            MIN_EDITOR_HEIGHT,
            lines * LINE_HEIGHT + PADDING,
        );

        return height;

    }

    updateEditorSize(width, height) {
        // console.log('w:', width, 'h:', height);

        this.foreignObject.setAttribute('width', width);
        this.foreignObject.setAttribute('height', height);


        this.size_ = new Blockly.utils.Size(width, height);

        // console.log(this.size_);
    }

    render_() {
        const height = this.getEditorSize();
        this.updateBorderColor();
        this.updateEditorSize(EDITOR_WIDTH, height);
    }
}

Blockly.fieldRegistry.register(
    'field_code_editor',
    FieldCodeEditor
);