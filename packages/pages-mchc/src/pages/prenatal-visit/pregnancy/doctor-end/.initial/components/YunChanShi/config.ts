import { FormConfig } from '@lm_fe/components_m'
import { otherOptions as Options, rt_ctx } from '@lm_fe/env'
import { conceive_mode_conf, mlUltrasounds_fd } from "@lm_fe/pages";
import { defineFormConfig } from '@lm_fe/service';
const ctx = rt_ctx
const React = ctx.React

const config: Array<FormConfig> = [
    {
        name: 'pregnancyHistories',
        key: '.pregnancyHistories',
        label: '',
        input_type: 'pregnancyHistoryTable',
        input_props: {
            ignoreKeys: [
                'children.childGender',
                'children.childLiving',
                'children.childDeathTime',
                'children.childDeathNote',
                'children.sequelaNote',
                'children.neonateWeight',
            ],
            tableColumns: [
                {
                    key: 'gravidityindex',
                    title: '孕次',
                    width: 30,
                    editor: { name: '', key: '', input_type: 'input', unEditable: true },
                },
                {
                    key: 'year',
                    title: '年-月',
                    width: 50,
                    editor: { name: '', key: '', input_type: 'filterDateInput' },
                },
                {
                    title: '流产',
                    children: [
                        {
                            key: 'naturalAbortion',
                            title: '自然',
                            width: 30,
                            editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                        },
                        {
                            key: 'medicalAbortion',
                            title: '药物',
                            width: 30,
                            editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                        },
                        {
                            key: 'surgicalAbortion',
                            title: '人工',
                            width: 30,
                            editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                        },
                        {
                            key: 'currettage',
                            title: '清宫',
                            width: 30,
                            editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                        },
                    ],
                },
                {
                    key: 'inducedLabor',
                    title: '引产',
                    width: 30,
                    editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                },
                {
                    key: 'fetusdeath',
                    title: '死胎',
                    width: 30,
                    editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                },
                {
                    key: 'preterm',
                    title: '早产',
                    width: 30,
                    editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                },
                {
                    key: 'term',
                    title: '足月产',
                    width: 40,
                    editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                },
                {
                    title: '分娩方式',
                    children: [
                        {
                            key: 'vaginalDelivery',
                            title: '顺产',
                            width: 30,
                            editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                        },
                        {
                            key: 'operationType',
                            title: '手术产式',
                            width: 50,
                            editor: {
                                name: '',
                                key: '',
                                input_type: 'select',
                                input_props: { options: Options.operationOptions },
                            },
                        },
                    ],
                },
                {
                    title: '产后情况',
                    children: [
                        {
                            key: 'hemorrhage',
                            title: '出血',
                            width: 30,
                            editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                        },
                        {
                            key: 'puerperalFever',
                            title: '产褥热',
                            width: 40,
                            editor: { name: '', key: '', input_type: 'checkbox', input_props: { type: 'default' } },
                        },
                    ],
                },
                {
                    key: 'gestationalWeek',
                    title: '孕周',
                    width: 40,
                    editor: { name: '', key: '', input_type: 'input' },
                },
                {
                    key: 'fetalcount',
                    title: '胎数',
                    width: 35,
                    editor: { name: '', key: '', input_type: 'input', input_props: { type: 'number' } },
                },
                {
                    title: '小孩情况',
                    children: [
                        {
                            key: 'children.childGender',
                            title: '性别',
                            width: 30,
                            editor: {
                                name: '',
                                key: '',
                                input_type: 'select',
                                input_props: { options: Options.genderOptions },
                            },
                        },
                        {
                            key: 'children.childLiving',
                            title: '生存',
                            width: 30,
                            editor: {
                                name: '',
                                key: '',
                                input_type: 'select',
                                input_props: { options: Options.livingOptions },
                            },
                        },
                        {
                            key: 'children.childDeathTime',
                            width: 100,
                            title: '死亡时间',
                            editor: { name: '', key: '', input_type: 'filterDateInput' },
                        },
                        {
                            key: 'children.childDeathNote',
                            width: 100,
                            title: '死亡原因',
                            editor: { name: '', key: '', input_type: 'input' },
                        },
                        {
                            key: 'children.sequelaNote',
                            title: '后遗症',
                            width: 30,
                            editor: { name: '', key: '', input_type: 'input' },
                        },
                        {
                            key: 'children.neonateWeight',
                            title: '出生体重(kg)',
                            width: 60,
                            editor: { name: '', key: '', input_type: 'input', input_props: { type: 'number' } },
                        },
                    ],
                },
                { key: 'hospital', title: '分娩医院', width: 80, editor: { name: '', key: '', input_type: 'input' } },
                {
                    key: 'exceptionalcase',
                    title: '特殊情况',
                    width: 200,
                    editor: { name: '', key: '', input_type: 'input' },
                },
            ],
        },
    },
]

export default [
    {
        "key": "id",
        "form_hidden": true
    },
    {
      "key": "isBanned",
      "form_hidden": true
    },
    {
        "name": "medicalHistory.id",
        "form_hidden": true
    },
    {
        "name": "月经史",
        "children": [
            {
                "key": "medicalHistory.menarche",
                "label": "初\u3000\u3000潮",
                "inputType": "input",
                "rules": [
                    {
                        "required": false,
                        "message": "初潮是必填项"
                    }
                ],
                "inputProps": {
                    "width": 60,
                    "type": "number"
                },
                "span": 4
            },
            {
                "key": "medicalHistory.menstrualCycle",
                "label": "月经周期",
                "inputType": "input",
                "rules": [
                    {
                        "required": false,
                        "message": "月经周期是必填项"
                    }
                ],
                "inputProps": {
                    "width": 60
                },
                "span": 4
            },
            {
                "key": "medicalHistory.menstrualPeriod",
                "label": "持续天数",
                "inputType": "input",
                "rules": [
                    {
                        "required": false,
                        "message": "月经持续天数是必填项"
                    }
                ],
                "inputProps": {
                    "width": 60
                },
                "span": 4
            },
            {
                "key": "medicalHistory.menstrualVolume",
                "label": "经\u3000\u3000量",
                "disabled_check": true,
                "inputType": "MC",
                "rules": [
                    {
                        "required": false,
                        "message": "经量是必填项"
                    }
                ],
                "inputProps": {
                    "marshal": 0,
                    "width": 100,
                    "options": [
                        {
                            "value": "多",
                            "label": "多"
                        },
                        {
                            "value": "中",
                            "label": "中"
                        },
                        {
                            "value": "少",
                            "label": "少"
                        }
                    ]
                },
                "span": 4
            },
            {
                "key": "medicalHistory.dysmenorrhea",
                "label": "痛\u3000\u3000经",
                "inputType": "MC",
                "rules": [
                    {
                        "required": false,
                        "message": "痛经是必填项"
                    }
                ],
                "inputProps": {
                    "marshal": 2,
                    "frugal": true,
                    "options": [
                        {
                            "value": false,
                            "label": "无"
                        },
                        {
                            "value": true,
                            "label": "有",
                            "warning": true,
                            "inputType": "input"
                        }
                    ]
                },
                "span": 6
            }
        ]
    },
    {
        label: '婚姻情况',
        children: [
            {
                key: 'maritalAge',
                label: '结婚年龄',
                inputType: 'input',
                inputProps: {
                    width: 60,
                    type: 'number',
                },
                isNewRow: true,
                span: 4,
            },
            {
                key: 'maritalStatus',
                label: '婚姻史',
                inputType: 'MC',
                rules: [
                    {
                        required: false,
                        message: '婚姻史是必填项',
                    },
                ],
                inputProps: {
                    options: [
                        {
                            label: '已婚',
                            value: 1,
                        },
                        {
                            label: '未婚',
                            value: 2,
                        },
                        {
                            label: '离异',
                            value: 3,
                        },
                        {
                            label: '再婚',
                            value: 4,
                        },
                        {
                            label: '丧偶',
                            value: 5,
                        },
                    ],
                    marshal: 0,
                },
                span: 8,
            },
            {
                key: 'nearRelation',
                label: '近亲结婚',
                inputType: 'MC',
                rules: [
                    {
                        required: false,
                        message: '近亲结婚是必填项',
                    },
                ],
                inputProps: {
                    options: [
                        {
                            label: '否',
                            value: false,
                        },
                        {
                            label: '是',
                            value: true,
                            warning: true,
                        },
                    ],
                    marshal: 0,
                },
                span: 4,
            },
        ],
    },
    {
        name: '孕产史',
        children: [
            {
                key: 'pregnancymh',
                label: '',
                inputType: 'pregnancy_history_v2',
                span: 24,
            },
        ],
    },
]
