import { defineFormConfig } from '@lm_fe/service';

/**
 * 宫颈病变随访复诊病历动态表单配置
 * table_config 标题：妇科专病-专科病历-PathologicalBiopsyFollowUp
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
        "label": "一、主诉及现病史",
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
        "label": "二、本次随访",
        "children": [
            {
                "label": "就诊目的",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalVisitPurpose",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "常规随访",
                            "label": "常规随访"
                        },
                        {
                            "value": "术后复查",
                            "label": "术后复查"
                        },
                        {
                            "value": "持续HPV感染评估",
                            "label": "持续HPV感染评估"
                        }
                    ]
                }
            },
            {
                "label": "上次就诊时间",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalLastVisitDate",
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
                "label": "上次就诊情况",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalLastVisitNote",
                "layout": "2/3",
                "inputType": "text_area",
                "inputProps": {
                    "placeholder": "请输入上次就诊情况",
                    "rows": 2
                }
            }
        ]
    },
    {
        "label": "三、既往治疗及筛查",
        "children": [
            {
                "label": "治疗史",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalTreatmentHistory",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "LEEP",
                            "label": "LEEP"
                        },
                        {
                            "value": "锥切",
                            "label": "锥切"
                        },
                        {
                            "value": "激光",
                            "label": "激光"
                        },
                        {
                            "value": "光动力",
                            "label": "光动力"
                        },
                        {
                            "value": "红卡",
                            "label": "红卡"
                        }
                    ]
                }
            },
            {
                "label": "治疗时间",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalTreatmentHistoryDate",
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
                "label": "既往病理",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalPathologyHistory",
                "layout": "2/3",
                "inputType": "text_area",
                "inputProps": {
                    "placeholder": "请输入既往病理",
                    "rows": 2
                }
            },
            {
                "label": "上次筛查HPV",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalPreviousHpv",
                "layout": "1/2",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入上次筛查HPV结果",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "上次筛查TCT",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalPreviousTct",
                "layout": "1/2",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入上次筛查TCT结果",
                    "style": {
                        "width": "100%"
                    }
                }
            }
        ]
    },
    {
        "label": "四、本次检查及评估",
        "children": [
            {
                "label": "本次检查HPV",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalCurrentHpv",
                "layout": "1/3",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入本次检查HPV结果",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "本次检查TCT",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalCurrentTct",
                "layout": "1/3",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入本次检查TCT结果",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "其他检查",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalOtherCheck",
                "layout": "1/3",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入其他检查结果",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "评估",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalFollowUpAssessment",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "HPV转阴、细胞学正常，规律随访",
                            "label": "HPV转阴、细胞学正常，规律随访"
                        },
                        {
                            "value": "HPV持续阳性、细胞学正常，继续观察+干预治疗",
                            "label": "HPV持续阳性、细胞学正常，继续观察+干预治疗"
                        },
                        {
                            "value": "细胞学异常，需再次阴道镜评估",
                            "label": "细胞学异常，需再次阴道镜评估"
                        },
                        {
                            "value": "可疑病变残留/复发",
                            "label": "可疑病变残留/复发"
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
        "label": "五、随访计划",
        "children": [
            {
                "label": "随访计划",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalFollowUpPlan",
                "layout": "1/1",
                "inputType": "MC",
                "inputProps": {
                    "type": "multiple",
                    "marshal": 2,
                    "options": [
                        {
                            "value": "继续定期随访观察",
                            "label": "继续定期随访观察"
                        },
                        {
                            "value": "予红卡局部免疫治疗",
                            "label": "予红卡局部免疫治疗"
                        },
                        {
                            "value": "予抗病毒药物保守治疗",
                            "label": "予抗病毒药物保守治疗"
                        },
                        {
                            "value": "择期宫颈激光治疗",
                            "label": "择期宫颈激光治疗"
                        },
                        {
                            "value": "择期光动力治疗",
                            "label": "择期光动力治疗"
                        },
                        {
                            "value": "建议LEEP手术治疗",
                            "label": "建议LEEP手术治疗"
                        },
                        {
                            "value": "建议宫颈锥切手术",
                            "label": "建议宫颈锥切手术"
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
                "label": "下次复查时间",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalNextReviewDate",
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
                "label": "复查项目",
                "name": "earlyPregnancyCheckMedicalHistory.cervicalNextReviewItems",
                "layout": "2/3",
                "inputType": "input",
                "inputProps": {
                    "placeholder": "请输入复查项目",
                    "style": {
                        "width": "100%"
                    }
                }
            },
            {
                "label": "予HPV感染及宫颈病变健康宣教、性生活指导、疫苗接种指导；嘱异常出血、腹痛随时就诊，严格遵医嘱随访，避免失访。",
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
