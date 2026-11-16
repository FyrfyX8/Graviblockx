import * as Blockly from 'blockly';

export const gtvisual = Blockly.Theme.defineTheme('customTheme', {
    base: Blockly.Themes.Zelos,

    categoryStyles: {
        logic_category: {
            color: '#3280d3'
        },
        loop_category: {
            colour: '#6ca115'
        },
        event_category: {
            colour: '#c9b81e'
        },
        signal_category: {
            colour: '#2cbcc1'
        },
        sequence_category: {
            colour: '#1bbc8c'
        },
        flow_category: {
            colour: '#5c53da'
        },
        math_category: {
            colour: '#2127db'
        },
        text_category: {
            colour: '#13b80d'
        },
        list_category: {
            colour: '#9515cf'
        },
        special_category: {
            colour: '#616161'
        },
        variable_category: {
            colour: '#ed8e2f'
        },
        procedure_category: {
            colour: '#d118cb'
        },
    },

    blockStyles: {
        logic_blocks: {
            colourPrimary: '#3280d3',
            colourSecondary: '#84b3e5',
            colourTertiary: '#2866a9'
        },
        loop_blocks: {
            colourPrimary: '#6ca115',
            colourSecondary: '#a7c773',
            colourTertiary: '#568111',
        },
        event_blocks: {
            colourPrimary: '#c9b81e',
            colourSecondary: '#dfd478',
            colourTertiary: '#a19318',
        },
        signal_blocks: {
            colourPrimary: '#2cbcc1',
            colourSecondary: '#80d7da',
            colourTertiary: '#23969a',
        },
        sequence_blocks: {
            colourPrimary: '#1bbc8c',
            colourSecondary: '#76d7ba',
            colourTertiary: '#169670',
        },
        flow_blocks: {
            colourPrimary: '#5371da',
            colourSecondary: '#98aae9',
            colourTertiary: '#425aae',
        },
        math_blocks: {
            colourPrimary: '#2127db',
            colourSecondary: '#7a7de9',
            colourTertiary: '#1a1faf',
        },
        text_blocks: {
            colourPrimary: '#13b80d',
            colourSecondary: '#71d46e',
            colourTertiary: '#0f930a',
        },
        list_blocks: {
            colourPrimary: '#9515cf',
            colourSecondary: '#bf73e2',
            colourTertiary: '#7711a6',
        },
        special_blocks: {
            colourPrimary: '#616161',
            colourSecondary: '#a0a0a0',
            colourTertiary: '#4e4e4e',
        },
        variable_blocks: {
            colourPrimary: '#ed8e2f',
            colourSecondary: '#f4bb82',
            colourTertiary: '#be7226',
        },
        procedure_blocks: {
            colourPrimary: '#bf18b9',
            colourSecondary: '#d974d5',
            colourTertiary: '#991394',
        }
    }
});