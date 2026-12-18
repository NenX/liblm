import { defineFormConfig } from '@lm_fe/service';

/**
 * 宫颈病变初诊病历动态表单配置
 * table_config 标题：妇科专病-专科病历-PathologicalBiopsy
 */
const formConfig: any = [
    {
        "name": "id",
        "form_hidden": true
    },
    {
        "name": "earlyPregnancyCheckDiagnosisAndTreatment.id",
        "form_hidden": true
    },
    {
        "name": "earlyPregnancyCheckInspection.id",
        "form_hidden": true
    },
    {
        "name": "earlyPregnancyCheckMedicalHistory.id",
        "form_hidden": true
    },
    {
        "name": "womenHealthcarePhysicalExamination.id",
        "form_hidden": true
    },
    {
        "label": "一、病历记录",
        "children": [
            {
                "label": "主诉",
                "name": "earlyPregnancyCheckMedicalHistory.chiefComplaint",
                "layout": "1/1",
                "inputType": "text_area",
                "inputProps": {
                    "placeholder": "请输入主诉",
                    "rows": 2
                }
            },
            {
                "label": "现病史",
                "name": "earlyPregnancyCheckMedicalHistory.medicalHistoryNowNote",
                "layout": "1/1",
                "inputType": "text_area",
                "inputProps": {
                    "placeholder": "请输入现病史",
                    "rows": 3
                }
            }
        ]
    },
    {
        "label": "二、月经及婚育史",
        "children": [
            {
                "label": "末次月经",
                "name": "earlyPregnancyCheckMedicalHistory.lmd",
                "layout": "1/3",
                "inputType": "DatePicker",
                "inputProps": {
                    "format": "YYYY-MM-DD",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "绝经",
                "name": "earlyPregnancyCheckMedicalHistory.jj",
                "layout": "2/3",
                "inputType": "MC",
                "inputProps": {
                    "type": "single",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "否",
                            "label": "否"
                        },
                        {
                            "value": "是",
                            "label": "是",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入绝经年龄",
                                "style": {
                                    "width": 90
                                }
                            },
                            "prefix": "，绝经年龄：",
                            "suffix": "岁"
                        }
                    ],
                    "frugal": true
                }
            },
            {
                "label": "孕",
                "name": "earlyPregnancyCheckMedicalHistory.gravidity",
                "layout": "1/4",
                "inputType": "input_number",
                "inputProps": {
                    "placeholder": "次",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "产",
                "name": "earlyPregnancyCheckMedicalHistory.parity",
                "layout": "1/4",
                "inputType": "input_number",
                "inputProps": {
                    "placeholder": "次",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "备孕",
                "name": "earlyPregnancyCheckMedicalHistory.syjh",
                "layout": "1/2",
                "inputType": "MC",
                "inputProps": {
                    "type": "single",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "否",
                            "label": "否"
                        },
                        {
                            "value": "是",
                            "label": "是"
                        }
                    ],
                    "frugal": true
                }
            },
            {
                "label": "避孕方式",
                "name": "earlyPregnancyCheckMedicalHistory.byfs",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "未避孕",
                            "label": "未避孕"
                        },
                        {
                            "value": "宫内节育器",
                            "label": "宫内节育器"
                        },
                        {
                            "value": "复方短效口服避孕药",
                            "label": "复方短效口服避孕药"
                        },
                        {
                            "value": "长效避孕针",
                            "label": "长效避孕针"
                        },
                        {
                            "value": "避孕套",
                            "label": "避孕套"
                        },
                        {
                            "value": "皮下埋植剂",
                            "label": "皮下埋植剂"
                        },
                        {
                            "value": "其他",
                            "label": "其他",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入",
                                "style": {
                                    "width": 180
                                }
                            },
                            "prefix": "："
                        }
                    ]
                }
            }
        ]
    },
    {
        "label": "三、宫颈病变相关病史",
        "children": [
            {
                "label": "是否宫颈三级预防及宫颈病变知识宣教",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalHealthEducation",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "single",
                    "marshal": 0,
                    "options": [
                        {
                            "value": "否",
                            "label": "否"
                        },
                        {
                            "value": "是",
                            "label": "是"
                        }
                    ]
                }
            },
            {
                "label": "HPV疫苗",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalHpvVaccine",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "single",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "未接种",
                            "label": "未接种"
                        },
                        {
                            "value": "二价",
                            "label": "二价",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入接种情况",
                                "style": {
                                    "width": 180
                                }
                            },
                            "prefix": "，接种情况："
                        },
                        {
                            "value": "四价",
                            "label": "四价",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入接种情况",
                                "style": {
                                    "width": 180
                                }
                            },
                            "prefix": "，接种情况："
                        },
                        {
                            "value": "九价",
                            "label": "九价",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入接种情况",
                                "style": {
                                    "width": 180
                                }
                            },
                            "prefix": "，接种情况："
                        }
                    ],
                    "frugal": true
                }
            },
            {
                "label": "过敏史",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalAllergyHistory",
                "layout": "1/1",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入过敏史",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "既往史",
                "name": "earlyPregnancyCheckMedicalHistory.jws",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "高血压",
                            "label": "高血压"
                        },
                        {
                            "value": "糖尿病",
                            "label": "糖尿病"
                        },
                        {
                            "value": "免疫抑制",
                            "label": "免疫抑制"
                        },
                        {
                            "value": "其他",
                            "label": "其他",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入",
                                "style": {
                                    "width": 180
                                }
                            },
                            "prefix": "："
                        }
                    ]
                }
            },
            {
                "label": "宫颈病史",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalDiseaseHistory",
                "layout": "1/1",
                "inputType": "text_area",
                "inputProps": {
                    "placeholder": "请输入宫颈病史",
                    "rows": 2
                }
            }
        ]
    },
    {
        "label": "四、筛查与评估",
        "children": [
            {
                "label": "本次筛查HPV",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalCurrentHpv",
                "layout": "1/2",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入本次筛查HPV结果",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "本次筛查TCT",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalCurrentTct",
                "layout": "1/2",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入本次筛查TCT结果",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "既往筛查史",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalScreeningHistory",
                "layout": "1/1",
                "inputType": "text_area",
                "inputProps": {
                    "placeholder": "请输入既往筛查史",
                    "rows": 2
                }
            },
            {
                "label": "评估",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalEvaluation",
                "layout": "1/1",
                "inputType": "text_area",
                "inputProps": {
                    "placeholder": "请输入评估",
                    "rows": 2
                }
            },
            {
                "label": "风险分层",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalRiskStratification",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "高危HPV持续感染",
                            "label": "高危HPV持续感染"
                        },
                        {
                            "value": "LSIL",
                            "label": "LSIL"
                        },
                        {
                            "value": "HSIL",
                            "label": "HSIL"
                        },
                        {
                            "value": "ASC-US",
                            "label": "ASC-US"
                        },
                        {
                            "value": "ASC-H",
                            "label": "ASC-H"
                        },
                        {
                            "value": "其他",
                            "label": "其他",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入",
                                "style": {
                                    "width": 180
                                }
                            },
                            "prefix": "："
                        }
                    ]
                }
            }
        ]
    },
    {
        "label": "五、诊疗计划",
        "children": [
            {
                "label": "诊疗计划",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalTreatmentPlan",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "预约阴道镜检查+必要时宫颈活检/ECC",
                            "label": "预约阴道镜检查+必要时宫颈活检/ECC"
                        },
                        {
                            "value": "定期观察随访",
                            "label": "定期观察随访"
                        },
                        {
                            "value": "HPV疫苗宣教及接种指导",
                            "label": "HPV疫苗宣教及接种指导"
                        },
                        {
                            "value": "药物保守治疗（干扰素/红卡局部治疗）",
                            "label": "药物保守治疗（干扰素/红卡局部治疗）"
                        },
                        {
                            "value": "物理治疗（宫颈激光治疗）",
                            "label": "物理治疗（宫颈激光治疗）"
                        },
                        {
                            "value": "光动力治疗",
                            "label": "光动力治疗"
                        },
                        {
                            "value": "行宫颈LEEP术治疗",
                            "label": "行宫颈LEEP术治疗"
                        },
                        {
                            "value": "行宫颈冷刀锥切术",
                            "label": "行宫颈冷刀锥切术"
                        },
                        {
                            "value": "其他",
                            "label": "其他",
                            "inputType": "input",
                            "props": {
                                "placeholder": "请输入",
                                "style": {
                                    "width": 180
                                }
                            },
                            "prefix": "："
                        }
                    ]
                }
            },
            {
                "label": "向患者充分告知宫颈筛查结果、病变风险、各类治疗及随访方案利弊，签署宫颈病变诊治关爱服务记录表及诊治咨询服务同意书，患者知情理解；",
                "inputType": "title",
                "layout": "1/1"
            },
            {
                "label": "嘱禁止性生活、盆浴、阴道冲洗，若出现阴道大量出血、明显腹痛、发热等不适及时就诊，遵医嘱复诊，杜绝失访。",
                "inputType": "title",
                "layout": "1/1"
            },
            {
                "label": "就诊日期",
                "name": "earlyPregnancyCheckDiagnosisAndTreatment.registrationDate",
                "layout": "1/2",
                "inputType": "DatePicker",
                "inputProps": {
                    "format": "YYYY-MM-DD",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "接诊医生",
                "name": "earlyPregnancyCheckDiagnosisAndTreatment.diagnoseDoctor",
                "layout": "1/2",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入接诊医生",
                    "style": {
                        "width": "100%"
                    }
                }
            }
        ]
    }
];

export default defineFormConfig(formConfig);
