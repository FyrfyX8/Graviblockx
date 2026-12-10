import * as Blockly from 'blockly'

import { EditorView, keymap } from '@codemirror/view';
import { python } from '@codemirror/lang-python';
import { indentWithTab } from '@codemirror/commands';
import { syntaxHighlighting, defaultHighlightStyle } from '@codemirror/language';

const PADDING = 16;
const MIN_EDITOR_WIDTH = 30;
const MIN_EDITOR_HEIGHT = 50;


class FieldCodeEditor extends Blockly.Field {

    foreignObject_;
    editor_;
    container_;
    borderColor;

    constructor(value, validator) {
        super(value, validator);

        this.SERIALIZABLE = true;

    }

    static fromJson(options) {
        return new FieldCodeEditor(null, null);
    }

    initView() {
        this.foreignObject_ = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'foreignObject'
        )

        this.foreignObject_.setAttribute('width', MIN_EDITOR_WIDTH);
        this.foreignObject_.setAttribute('height', MIN_EDITOR_HEIGHT);
        this.foreignObject_.setAttribute('y', 8);
        this.foreignObject_.setAttribute('x', -2);

        this.container_ = document.createElement('div');
        this.container_.className = 'blockly-code-editor';

        this.foreignObject_.appendChild(this.container_);
        this.fieldGroup_.appendChild(this.foreignObject_);

        this.editor_ = new EditorView({
            doc: this.getValue(),

            extensions: [
                python(),
                keymap.of([indentWithTab]),
                syntaxHighlighting(defaultHighlightStyle),

                EditorView.updateListener.of(update => {
                    if (!update.docChanged) return;

                    this.setValue(update.state.doc.toString());
                    this.updateSize_();
                }),

            ],

            parent: this.container_
        });

        this.editor_.dom.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                event.stopPropagation();
            }
        });

        this.updateSize_();
    }

    applyColour() {
        const sourceBlock = this.getSourceBlock();
        this.borderColor = sourceBlock.getColourTertiary();
    }

    getEditorSize_() {
        if (!this.editor_) {
            return {
                width: MIN_EDITOR_WIDTH,
                height: MIN_EDITOR_HEIGHT
            };
        }

        const editorWidth = Math.max(...[...this.editor_.contentDOM.children].map(line => line.scrollWidth));
        const editorHeight = this.editor_.dom.scrollHeight;

        return {
            width: Math.max(
                MIN_EDITOR_WIDTH,
                editorWidth + PADDING
            ),
            height: Math.max(
                MIN_EDITOR_HEIGHT,
                editorHeight + PADDING
            ),
        };
    }

    updateSize_(margin = 0) {
        const size = this.getEditorSize_()
        const width = size.width;
        const height = size.height;

        this.foreignObject_.setAttribute('width', `${width}`);
        this.foreignObject_.setAttribute('height', `${height}`);

        this.size_.width = width;
        this.size_.height = height;

        console.log('for', this.foreignObject_.getAttribute('height'), 'this', this.size_.height);

        this.positionBorderRect_()
    }

    render_() {
        super.render_();
        this.updateSize_();
    }
}

Blockly.fieldRegistry.register(
    'field_code_editor',
    FieldCodeEditor
);