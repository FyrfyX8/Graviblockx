import * as Blockly from 'blockly'

import { EditorView, keymap } from '@codemirror/view';
import { python } from '@codemirror/lang-python';
import { indentWithTab } from '@codemirror/commands';
import { syntaxHighlighting, defaultHighlightStyle } from '@codemirror/language';
import {Grid} from "blockly";

const EDITOR_WIDTH = 300;
const PADDING = 16;
const MIN_EDITOR_HEIGHT = 50;


class FieldCodeEditor extends Blockly.Field {
    constructor(value, validator, width = EDITOR_WIDTH) {
        super(value, validator);

        this.SERIALIZABLE = true;

        this.editorWidth = width;
        this.foreignObject = null;
        this.editor = null;
        this.container = null;
    }

    static fromJson(options) {
        const value = Blockly.utils.parsing.replaceMessageReferences(
            options['value'],
        );
        return new FieldCodeEditor(value, null, options['width']);
    }

    initView() {
        this.foreignObject = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'foreignObject'
        )

        this.foreignObject.setAttribute('width', this.editorWidth);
        this.foreignObject.setAttribute('height', MIN_EDITOR_HEIGHT);
        this.foreignObject.setAttribute('y', 6);
        this.foreignObject.setAttribute('x', -1);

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

                    try {
                        this.setValue(update.state.doc.toString());
                    }
                    catch (e) {}
                    this.getEditorSize_();
                }),

            ],

            parent: this.container
        });

        this.editor.dom.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                event.stopPropagation();
            }
        });

        this.updateEditorColors_()
    }

    updateEditorColors_() {
        const block = this.getSourceBlock();

        this.container.style.borderColor = block.getColourTertiary();
    }

    getEditorSize_() {
        if (!this.editor) return MIN_EDITOR_HEIGHT;

        const editorHeight = this.editor.dom.scrollHeight;

        return Math.max(
            MIN_EDITOR_HEIGHT,
            editorHeight + PADDING
        );
    }

    updateSize_(margin = 0) {
        // console.log('w:', width, 'h:', height);
        const width = this.editorWidth
        const height = this.getEditorSize_();

        this.foreignObject.setAttribute('width', `${width}`);
        this.foreignObject.setAttribute('height', `${height}`);

        this.size_.width = width;
        this.size_.height = height;

        console.log('for', this.foreignObject.getAttribute('height'), 'this', this.size_.height);

        this.positionBorderRect_()
        // console.log(this.size_);
        // console.log(this.size_);
    }

    render_() {
        const height = this.getEditorSize_();
        this.updateEditorColors_();
        this.updateSize_(this.editorWidth, height);
    }
}

Blockly.fieldRegistry.register(
    'field_code_editor',
    FieldCodeEditor
);