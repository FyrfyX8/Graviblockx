export const toolboxCategories= {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category',
      name: 'Logic',
      categorystyle: 'logic_category',
      contents: [
        {
          kind: 'block',
          type: 'controls_if',
        },
        {
          kind: 'block',
          type: 'controls_match',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'logic_compare',
        },
        {
          kind: 'block',
          type: 'logic_operation',
        },
        {
          kind: 'block',
          type: 'logic_negate',
        },
        {
          kind: 'block',
          type: 'logic_boolean',
        },
        {
          kind: 'block',
          type: 'logic_null',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'logic_ternary',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Loops',
      categorystyle: 'loop_category',
      contents: [
        {
          kind: 'block',
          type: 'controls_repeat_ext',
          inputs: {
            TIMES: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 10,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'controls_whileUntil',
        },
        {
          kind: 'block',
          type: 'controls_for',
          inputs: {
            FROM: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
            TO: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 10,
                },
              },
            },
            BY: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'controls_forEach',
        },
        {
          kind: 'block',
          type: 'controls_flow_statements',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'controls_wait_s',
          inputs: {
            TIME: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 10,
                },
              },
            }
          },
        },
        {
          kind: 'block',
          type: 'controls_wait_min',
          inputs: {
            TIME: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 10,
                },
              },
            }
          },
        },
        {
          kind: 'block',
          type: 'controls_wait_h',
          inputs: {
            TIME: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            }
          },
        },
      ],
    },
    {
      kind: 'category',
      name: 'Events',
      categorystyle: 'event_category',
      contents: [
        {
          kind: 'block',
          type: 'event_on_received_power_signal',
        },
        {
          kind: 'block',
          type: 'signal_received_power_signal',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'event_connect_connected',
        },
        {
          kind: 'block',
          type: 'event_connect_disconnected'
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'event_on_script_start',
        },
        {
          kind: 'block',
          type: 'event_on_script_end'
        },
        {
          kind: 'block',
          type: 'event_schedule_shutdown',
        },
      ]
    },
    {
      kind: 'category',
      name: 'Signals',
      categorystyle: 'signal_category',
      contents: [
        {
          kind: 'block',
          type: 'signal_send',
        },
        {
          kind: 'block',
          type: 'signal_send_full',
        },
        {
          kind: 'block',
          type: 'signal_activate_connect_mode',
        },
        {
          kind: 'block',
          type: 'signal_deactivate_connect_mode',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'signal_receiver_signal',
          inputs: {
            COLOR: {
              shadow: {
                type: 'signal_number_color_shadow',
                fields: {
                  COLOR: 'RED',
                },
              },
            },
            STONE: {
              shadow: {
                type: 'signal_number_stone_shadow',
                fields: {
                  STONE: 'TRIGGER',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'signal_sender_signal',
          inputs: {
            COLOR: {
              shadow: {
                type: 'signal_number_color_shadow',
                fields: {
                  COLOR: 'RED',
                },
              },
            },
            STATUS: {
              shadow: {
                type: 'signal_number_status_shadow',
                fields: {
                  STATUS: 'ALL',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'signal_special_color_detector',
        },
        {
          kind: 'block',
          type: 'signal_special_electric_cannon',
          inputs: {
            COLOR: {
              shadow: {
                type: 'signal_number_color_shadow',
                fields: {
                  COLOR: 'RED',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'signal_special_dome_starter',
          inputs: {
            COLOR: {
              shadow: {
                type: 'signal_number_color_shadow',
                fields: {
                  COLOR: 'RED',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'signal_full_signal',
          inputs: {
            COLOR: {
              shadow: {
                type: 'signal_number_color_shadow',
                fields: {
                  COLOR: 'RED',
                },
              },
            },
            STATUS: {
              shadow: {
                type: 'signal_number_status_shadow',
                fields: {
                  STATUS: 'ALL',
                },
              },
            },
            STONE: {
              shadow: {
                type: 'signal_number_stone_shadow',
                fields: {
                  STONE: 'TRIGGER',
                },
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'signal_color_of_signal',
        },
        {
          kind: 'block',
          type: 'signal_status_of_signal',
        },
        {
          kind: 'block',
          type: 'signal_stone_of_signal',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'signal_number_color',
        },
        {
          kind: 'block',
          type: 'signal_number_status',
        },
        {
          kind: 'block',
          type: 'signal_number_stone',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Sequence',
      categorystyle: 'sequence_category',
      contents: [
        {
          kind: 'block',
          type: 'sequence_check',
          inputs: {
            SIGNAL: {
              shadow: {
                type: 'signal_received_power_signal',
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'sequence_this',
        },
        {
          kind: 'block',
          type: 'sequence_not',
        },
        {
          kind: 'block',
          type: 'sequence_if_true',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'sequence_signal',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'sequence_stop_and_wait',
        },
        {
          kind: 'block',
          type: 'sequence_with_lock',
        },
        {
          kind: 'block',
          type: 'sequence_acquire_lock',
          inputs: {
            ID: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: 'abc',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'sequence_release_lock',
          inputs: {
            ID: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: 'abc',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'sequence_is_lock_locked',
          inputs: {
            ID: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: 'abc',
                },
              },
            },
          },
        },
      ]
    },
    {
      kind: 'category',
      name: 'Math',
      categorystyle: 'math_category',
      contents: [
        {
          kind: 'block',
          type: 'math_number',
          fields: {
            NUM: 123,
          },
        },
        {
          kind: 'block',
          type: 'math_constant',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'math_arithmetic',
          inputs: {
            A: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
            B: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'math_single',
          inputs: {
            NUM: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 9,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'math_trig',
          inputs: {
            NUM: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 45,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'math_number_property',
          inputs: {
            NUMBER_TO_CHECK: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 0,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'math_round',
          fields: {
            OP: 'ROUND',
          },
          inputs: {
            NUM: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 3.1,
                },
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'math_on_list',
          fields: {
            OP: 'SUM',
          },
        },
        {
          kind: 'block',
          type: 'math_modulo',
          inputs: {
            DIVIDEND: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 64,
                },
              },
            },
            DIVISOR: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 10,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'math_constrain',
          inputs: {
            VALUE: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 50,
                },
              },
            },
            LOW: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
            HIGH: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 100,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'math_random_int',
          inputs: {
            FROM: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
            TO: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 100,
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'math_random_float',
        },
        {
          kind: 'block',
          type: 'math_atan2',
          inputs: {
            X: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
            Y: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 1,
                },
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
      ],
    },
    {
      kind: 'category',
      name: 'Text',
      categorystyle: 'text_category',
      contents: [
        {
          kind: 'block',
          type: 'text',
        },
        {
          kind: 'block',
          type: 'text_join',
        },
        {
          kind: 'block',
          type: 'text_append',
          inputs: {
            TEXT: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: '',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_print',
          inputs: {
            TEXT: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: '',
                },
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'text_length',
          inputs: {
            VALUE: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: 'abc',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_isEmpty',
          inputs: {
            VALUE: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: '',
                },
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'text_indexOf',
          inputs: {
            VALUE: {
              block: {
                type: 'variables_get',
              },
            },
            FIND: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: 'abc',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_charAt',
          inputs: {
            VALUE: {
              block: {
                type: 'variables_get',
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_getSubstring',
          inputs: {
            STRING: {
              block: {
                type: 'variables_get',
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'text_changeCase',
          inputs: {
            TEXT: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: 'abc',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_trim',
          inputs: {
            TEXT: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: 'abc',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_count',
          inputs: {
            SUB: {
              shadow: {
                type: 'text',
              },
            },
            TEXT: {
              shadow: {
                type: 'text',
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_replace',
          inputs: {
            FROM: {
              shadow: {
                type: 'text',
              },
            },
            TO: {
              shadow: {
                type: 'text',
              },
            },
            TEXT: {
              shadow: {
                type: 'text',
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'text_reverse',
          inputs: {
            TEXT: {
              shadow: {
                type: 'text',
              },
            },
          },
        },
      ],
    },
    {
      kind: 'category',
      name: 'Lists',
      categorystyle: 'list_category',
      contents: [
        {
          kind: 'block',
          type: 'lists_create_with',
        },
        {
          kind: 'block',
          type: 'lists_repeat',
          inputs: {
            NUM: {
              shadow: {
                type: 'math_number',
                fields: {
                  NUM: 5,
                },
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'lists_length',
        },
        {
          kind: 'block',
          type: 'lists_isEmpty',
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'lists_indexOf',
          inputs: {
            VALUE: {
              block: {
                type: 'variables_get',
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'lists_getIndex',
          inputs: {
            VALUE: {
              block: {
                type: 'variables_get',
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'lists_setIndex',
          inputs: {
            LIST: {
              block: {
                type: 'variables_get',
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'lists_getSublist',
          inputs: {
            LIST: {
              block: {
                type: 'variables_get',
              },
            },
          },
        },
        {
          kind: 'sep',
          gap : 50
        },
        {
          kind: 'block',
          type: 'lists_split',
          inputs: {
            DELIM: {
              shadow: {
                type: 'text',
                fields: {
                  TEXT: ',',
                },
              },
            },
          },
        },
        {
          kind: 'block',
          type: 'lists_sort',
        },
        {
          kind: 'block',
          type: 'lists_reverse',
        },
      ],
    },
    {
      kind: 'sep',
    },
    {
      kind: 'category',
      name: 'Special',
      categorystyle: 'special_category',
      contents: [
        {
          kind: 'block',
          type: 'special_custom_imports',
        },
        {
          kind: 'block',
          type: 'special_inject',
        },
        {
          kind: 'block',
          type: 'special_custom_code_statement',
          fields: {
            CODE: `print("hello world")`,
          },
        },
        {
          kind: 'block',
          type: 'special_custom_code_value',
          fields: {
            CODE: '[1, 2, 4]',
          },
        },
        {
          kind: 'block',
          type: 'special_log',
        },
      ],
    },
    {
      kind: 'category',
      name: 'Variables',
      categorystyle: 'variable_category',
      custom: 'VARIABLE',
    },
    {
      kind: 'category',
      name: 'Functions',
      categorystyle: 'procedure_category',
      custom: 'PROCEDURE',
    },
  ],
};

export const toolboxEmpty= {
  kind: 'categoryToolbox',
  contents: [],
};