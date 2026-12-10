import * as Blockly from 'blockly';

export const gtvisual = Blockly.Theme.defineTheme('gtvisual', {
    base: Blockly.Themes.Zelos,

    componentStyles: {
        workspaceBackgroundColour: '#ffffff',
        toolboxBackgroundColour: '#c3c3c3',
        flyoutBackgroundColour: '#eaeaea',
        gridColour: '#46505e',
    },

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
            colour: '#c64b2a'
        },
        sequence_category: {
            colour: '#3dc59b'
        },
        flow_category: {
            colour: '#5c53da'
        },
        math_category: {
            colour: '#3544e4'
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
            colourPrimary: '#c64b2a',
            colourSecondary: '#dd937f',
            colourTertiary: '#9e3c22',
        },
        sequence_blocks: {
            colourPrimary: '#3dc59b',
            colourSecondary: '#8bdcc3',
            colourTertiary: '#319e7c',
        },
        flow_blocks: {
            colourPrimary: '#5371da',
            colourSecondary: '#98aae9',
            colourTertiary: '#425aae',
        },
        math_blocks: {
            colourPrimary: '#3544e4',
            colourSecondary: '#868fef',
            colourTertiary: '#2a36b6',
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

export const gtvisualDarkMode = Blockly.Theme.defineTheme('gtvisualDarkMode', {
    base: gtvisual,

    componentStyles: {
        workspaceBackgroundColour: '#323232',
        toolboxBackgroundColour: '#2c2c2c',
        toolboxForegroundColour: '#ffffff',
        flyoutBackgroundColour: '#424242',
        flyoutForegroundColour: '#9b9bc8',
        scrollbarColour: '#656565',
        insertionMarkerColour: '#656565',
        cursorMarkerColour: '#656565',
        gridColour: '#a6a6a6',
    },

    categoryStyles: {
        special_category: {
            colour: '#818181'
        },
    },

    blockStyles: {
        special_blocks: {
            colourPrimary: '#818181',
            colourSecondary: '#b3b3b3',
            colourTertiary: '#676767',
        },
    },
});