/**
 * @license
 * Copyright 2023 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import * as Blockly from 'blockly/core';

const signalSend = {
    type: 'signal_send',
    style: "signal_blocks",
    message0: 'send signal %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const signalSendFull = {
    type: 'signal_send_full',
    style: "signal_blocks",
    message0: 'repeat signal %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const signalActivateConnectMode = {
    type: 'signal_activate_connect_mode',
    style: "signal_blocks",
    message0: 'activate Connect mode %1',
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const signalDeactivateConnectMode = {
    type: 'signal_deactivate_connect_mode',
    style: "signal_blocks",
    message0: 'deactivate Connect mode %1',
    args0: [
        {
            type: 'input_dummy',
            name: 'DUMMY',
        },
    ],
    inputsInline : true,
    previousStatement: null,
    nextStatement: null,
    tooltip: '',
    helpUrl: '',
}

const signalFullSignal = {
    type: 'signal_full_signal',
    style: "signal_blocks",
    message0: 'signal color:%1 receiver:%2 sender:%3',
    args0: [
        {
            type: 'input_value',
            name: 'COLOR',
            check: 'Number',
        },
        {
            type: 'input_value',
            name: 'STATUS',
            check: 'Number',
        },
        {
            type: 'input_value',
            name: 'STONE',
            check: 'Number',

        },
    ],
    inputsInline : true,
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
};

const signalReceiverSignal = {
    type: 'signal_receiver_signal',
    style: "signal_blocks",
    message0: 'receiving signal color:%1 sender:%2',
    args0: [
        {
            type: 'input_value',
            name: 'COLOR',
            check: 'Number',
        },
        {
            type: 'input_value',
            name: 'STONE',
            check: 'Number',

        },
    ],
    inputsInline : true,
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
};

const signalSenderSignal = {
    type: 'signal_sender_signal',
    style: "signal_blocks",
    message0: 'sending signal color:%1 receiver:%2',
    args0: [
        {
            type: 'input_value',
            name: 'COLOR',
            check: 'Number',
        },
        {
            type: 'input_value',
            name: 'STATUS',
            check: 'Number',
        },
    ],
    inputsInline : true,
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
};

const signalNumberSignalColor = {
    type: 'signal_number_color',
    style: "signal_blocks",
    message0: 'color:%1',
    args0: [
        {
            type: 'field_dropdown',
            name: 'COLOR',
            options: [
                [
                    'red',
                    'RED'
                ],
                [
                    'green',
                    'GREEN'
                ],
                [
                    'blue',
                    'BLUE'
                ],
            ]
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
};

const signalNumberSignalStatus = {
    type: 'signal_number_status',
    style: "signal_blocks",
    message0: 'receiver:%1',
    args0: [
        {
            type: 'field_dropdown',
            name: 'STATUS',
            options: [
                [
                    'all',
                    'ALL'
                ],
                [
                    'starter',
                    'STARTER'
                ],
                [
                    'switch',
                    'SWITCH'
                ],
                [
                    'connect',
                    'CONNECT'
                ],
                [
                    'sound',
                    'SOUND'
                ],
                [
                    'lever',
                    'LEVER'
                ],
                [
                    'cannon',
                    'CANNON'
                ],
            ]
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
};

const signalNumberSignalStone = {
    type: 'signal_number_stone',
    style: "signal_blocks",
    message0: 'sender: %1',
    args0: [
        {
            type: 'field_dropdown',
            name: 'STONE',
            options: [
                [
                    'tigger',
                    'TRIGGER'
                ],
                [
                    'finish',
                    'FINISH'
                ],
                [
                    'controller',
                    'CONTROLLER'
                ],
                [
                    'connect',
                    'CONNECT'
                ],
                [
                    'color',
                    'COLOR'
                ],
                [
                    'cannon',
                    'CANNON'
                ],
                [
                    'starter',
                    'STARTER'
                ],
            ]
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
};

const signalNumberSignalColorShadow = {
    type: 'signal_number_color_shadow',
    style: "signal_blocks",
    message0: '%1',
    args0: [
        {
            type: 'field_dropdown',
            name: 'COLOR',
            options: [
                [
                    'red',
                    'RED'
                ],
                [
                    'green',
                    'GREEN'
                ],
                [
                    'blue',
                    'BLUE'
                ],
            ]
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
};

const signalNumberSignalStatusShadow = {
    type: 'signal_number_status_shadow',
    style: "signal_blocks",
    message0: '%1',
    args0: [
        {
            type: 'field_dropdown',
            name: 'STATUS',
            options: [
                [
                    'all',
                    'ALL'
                ],
                [
                    'starter',
                    'STARTER'
                ],
                [
                    'switch',
                    'SWITCH'
                ],
                [
                    'connect',
                    'CONNECT'
                ],
                [
                    'sound',
                    'SOUND'
                ],
                [
                    'lever',
                    'LEVER'
                ],
                [
                    'cannon',
                    'CANNON'
                ],
            ]
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
};

const signalNumberSignalStoneShadow = {
    type: 'signal_number_stone_shadow',
    style: "signal_blocks",
    message0: '%1',
    args0: [
        {
            type: 'field_dropdown',
            name: 'STONE',
            options: [
                [
                    'tigger',
                    'TRIGGER'
                ],
                [
                    'finish',
                    'FINISH'
                ],
                [
                    'controller',
                    'CONTROLLER'
                ],
                [
                    'connect',
                    'CONNECT'
                ],
            ]
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
};

const signalSpecialColorDetector = {
    type: 'signal_special_color_detector',
    style: "signal_blocks",
    message0: 'Color Detector detected %1 marble',
    args0: [
        {
            type: 'field_dropdown',
            name: 'MARBLE',
            options: [
                [
                    'red',
                    'RED'
                ],
                [
                    'green',
                    'GREEN'
                ],
                [
                    'blue',
                    'BLUE'
                ],
                [
                    'silver',
                    'SILVER'
                ],
                [
                    'gold',
                    'GOLD'
                ],
            ]
        },
    ],
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
}

const signalSpecialElectricCannon = {
    type: 'signal_special_electric_cannon',
    style: "signal_blocks",
    message0: 'Electric Cannon %1 color:%2',
    args0: [
        {
            type: 'field_dropdown',
            name: 'ACTION',
            options: [
                [
                    'low shot',
                    'LOWSHOT'
                ],
                [
                    'button pressed',
                    'BUTTONPRESSED'
                ],
            ]
        },
        {
            type: 'input_value',
            name: 'COLOR',
            check: 'Number',
        },
    ],
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
}

const signalSpecialDomeStarter = {
    type: 'signal_special_dome_starter',
    style: "signal_blocks",
    message0: 'Dome Starter pressed. color:%1',
    args0: [
        {
            type: 'input_value',
            name: 'COLOR',
            check: 'Number',
        },
    ],
    output: "GTsignal",
    tooltip: '',
    helpUrl: '',
}

const signalColorOfSignal = {
    type: 'signal_color_of_signal',
    style: "signal_blocks",
    message0: 'color of %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
}

const signalStatusOfSignal = {
    type: 'signal_status_of_signal',
    style: "signal_blocks",
    message0: 'receiver of %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
}

const signalStoneOfSignal = {
    type: 'signal_stone_of_signal',
    style: "signal_blocks",
    message0: 'sender of %1',
    args0: [
        {
            type: 'input_value',
            name: 'SIGNAL',
            check: 'GTsignal',
        },
    ],
    inputsInline : true,
    output: 'Number',
    tooltip: '',
    helpUrl: '',
}


export const signalBlocks = Blockly.common.createBlockDefinitionsFromJsonArray([
    signalSend,
    signalSendFull,
    signalActivateConnectMode,
    signalDeactivateConnectMode,
    signalFullSignal,
    signalReceiverSignal,
    signalSenderSignal,
    signalNumberSignalColor,
    signalNumberSignalStatus,
    signalNumberSignalStone,
    signalNumberSignalColorShadow,
    signalNumberSignalStatusShadow,
    signalNumberSignalStoneShadow,
    signalSpecialColorDetector,
    signalSpecialElectricCannon,
    signalSpecialDomeStarter,
    signalColorOfSignal,
    signalStatusOfSignal,
    signalStoneOfSignal,
]);
