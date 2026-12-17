import { LazyAntd } from '@lm_fe/components'
// import { mchcLogger } from '@lm_fe/env'
import { fubaoRequest as request, formatDate } from '@lm_fe/utils'
import { AutoComplete, Button, Col, Form, message, Modal, Popconfirm, Row } from 'antd'
import dayjs from 'dayjs'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'
import { get, map, cloneDeep, set } from 'lodash'
import React, { useCallback, useEffect, useState } from 'react'
import {
    IModel_EarlyPregnancySurgicalTemplate,
    SModel_EarlyPregnancySurgicalTemplate,
} from 'src/pages/fubao/.stupid_model/models/EarlyPregnancySurgicalTemplate'
import { fuck_scheduling_valueToApi, fuck_scheduling_valueToForm } from '../../adapter'
import SingleCheckBox from '../SingleCheckBox'
import './index.less'

const { Select } = LazyAntd
const Option = Select.Option
dayjs.extend(isSameOrBefore)
dayjs().locale('zh-cn')

const options = [
    { label: '不可约', value: 0 },
    { label: '上午', value: 1 },
    { label: '下午', value: 2 },
    { label: '全天', value: 3 },
]

const WEEK_DAYS = [
    { key: 'MONDAY', label: '常规周一', cn: '周一', disabledKey: 'disabled1' },
    { key: 'TUESDAY', label: '常规周二', cn: '周二', disabledKey: 'disabled2' },
    { key: 'WEDNESDAY', label: '常规周三', cn: '周三', disabledKey: 'disabled3' },
    { key: 'THURSDAY', label: '常规周四', cn: '周四', disabledKey: 'disabled4' },
    { key: 'FRIDAY', label: '常规周五', cn: '周五', disabledKey: 'disabled5' },
    { key: 'SATURDAY', label: '常规周六', cn: '周六', disabledKey: 'disabled6' },
    { key: 'SUNDAY', label: '常规周日', cn: '周日', disabledKey: 'disabled7' },
] as const

const WEEK_LABEL_MAP: Record<string, string> = WEEK_DAYS.reduce((acc, item) => ({ ...acc, [item.key]: item.cn }), {})

const DEFAULT_DISABLED_MAP: Record<string, boolean> = {
    disabled1: false,
    disabled2: false,
    disabled3: false,
    disabled4: false,
    disabled5: false,
    disabled6: false,
    disabled7: false,
}

const BaseUrl = `/api/family/planning/getFamilyPlanningDefaultSetting`
const UpdateUrl = `/api/family/planning/addOrUpdateFamilyPlanningDefaultSetting`
const TimeSlot = 30

interface GlobalSettingModalProps {
    isGlobalSettingModalVisible: boolean
    setGlobalSettingModal: (visible: boolean) => void
    getReservationPanel: () => void
}

const GlobalSettingModal: React.FC<GlobalSettingModalProps> = ({
    isGlobalSettingModalVisible,
    setGlobalSettingModal,
    getReservationPanel,
}) => {
    const [form] = Form.useForm()
    const [data, setData] = useState<Record<string, any>>({})
    const [surgeryOptions, setSurgeryOptions] = useState<any[]>([])
    const [disabledMap, setDisabledMap] = useState<Record<string, boolean>>(DEFAULT_DISABLED_MAP)
    const [templates, setTemplates] = useState<IModel_EarlyPregnancySurgicalTemplate[]>([])
    const [popconfirmVisible, setPopconfirmVisible] = useState(false)
    const [am, setAm] = useState([] as any) // 上午时间段
    const [pm, setPm] = useState([] as any) // 下午时间段

    const syncDisabledState = useCallback((sourceValues: Record<string, any>) => {
        const nextDisabled: Record<string, boolean> = {}
        WEEK_DAYS.forEach((day) => {
            nextDisabled[day.disabledKey] = get(sourceValues, `${day.key}-attendanceSet`) === 0
        })
        setDisabledMap(nextDisabled)
    }, [])

    const getDefaultSetting = useCallback(
        async (currentTemplates: IModel_EarlyPregnancySurgicalTemplate[]) => {
            const res: any = (await request.get(BaseUrl)).data

            if (get(res, 'code') === 1) {
                const rawValues = get(res, 'data') || {}
                const details = fuck_scheduling_valueToForm(
                    get(rawValues, 'familyPlanningDefaultSettingDetails'),
                    currentTemplates,
                )
                const valuesCopy = { ...rawValues, ...details }

                // mchcLogger.log('abc getDefaultSetting', details, rawValues)
                form.setFieldsValue(valuesCopy)
                syncDisabledState(valuesCopy)
                setData(valuesCopy)
            }
        },
        [form, syncDisabledState],
    )

    useEffect(() => {
        let mounted = true

        const init = async () => {
            const list = await SModel_EarlyPregnancySurgicalTemplate.getList()
            if (!mounted) return

            setTemplates(list)
            setSurgeryOptions(
                list.map((item) => ({
                    label: item.operationName,
                    value: item.schedulingField,
                    withInput: true,
                    style: {
                        width: 50,
                        border: 'none',
                        borderBottom: '1px solid #FE547B',
                        fontSize: 12,
                        background: '#f5f6fa',
                    },
                })),
            )

            if (isGlobalSettingModalVisible) {
                await getDefaultSetting(list)
            }
        }

        init()

        return () => {
            mounted = false
        }
    }, [getDefaultSetting, isGlobalSettingModalVisible])

    const onChange = (_changed: any) => {}

    const handleSubmitData = (detailList: any[] = []) => {
        const notSubmitData = detailList.filter((item) => {
            let count = 0
            map(item, (value, key) => {
                if (key !== 'totalNumOfDay' && key.indexOf('Num') > -1) {
                    count += Number(value) || 0
                }
            })
            return count > 200000
        })

        if (notSubmitData.length > 0) {
            const whatDay = notSubmitData[0].whatDay
            return WEEK_LABEL_MAP[whatDay] || ''
        }
        return ''
    }

    const handleConfirm = async () => {
        const values = form.getFieldsValue()
        let submitData: any = fuck_scheduling_valueToApi(values, data, templates)

        const familyPlanningDefaultSettingDetails = get(submitData, 'familyPlanningDefaultSettingDetails')
        const day = handleSubmitData(familyPlanningDefaultSettingDetails)
        if (day) {
            message.error(`${day} 总号源数>200000，请调整设置，控制在200000个号源以内`)
            return
        }

        if (get(data, 'id')) {
            submitData = {
                id: get(data, 'id'),
                ...submitData,
            }
        }

        // mchcLogger.log('abc handleConfirm', data, submitData, values)
        const res: any = (await request.post(`${UpdateUrl}`, submitData)).data

        if (get(res, 'code') === 1) {
            setPopconfirmVisible(false)
            setGlobalSettingModal(false)
            getReservationPanel()
        }
    }

    const handleOk = () => {
        setPopconfirmVisible(true)
    }

    const handleValuesChange = (_changedValues: any, allValues: any) => {
        syncDisabledState(allValues)
        if (get(_changedValues, 'timeSlot')) {
            const timeSlot = get(_changedValues, 'timeSlot') || TimeSlot
            const amArr = compute('08:00', timeSlot, '12:00')
            const pmArr = compute('14:00', timeSlot, '18:00')
            setAm(amArr)
            setPm(pmArr)
        }
    }

    const handleClose = () => {
        setPopconfirmVisible(false)
        setGlobalSettingModal(false)
    }

    const compute = (startTimeString: string, value: number, endString: string) => {
        let arr = []
        let amStartTime = dayjs(`${formatDate(new Date())} ${startTimeString}`)
        let amEndTime = amStartTime.add(value, 'minutes')
        // console.log('-----7878787 000: ', {
        //     s: amStartTime.format('HH:mm'),
        //     e: amEndTime.format('HH:mm'),
        //     startTimeString,
        //     value,
        //     endString,
        // })
        while (amEndTime.isSameOrBefore(dayjs(`${formatDate(new Date())} ${endString}`))) {
            const obj = {
                periodStart: amStartTime.format('HH:mm'),
                periodEnd: amEndTime.format('HH:mm'),
            }
            arr.push(obj)
            amStartTime = amEndTime
            amEndTime = amStartTime.add(value, 'minutes')
        }
        return arr
    }

    return (
        <Modal
            centered
            title="手术排班全局设置"
            visible={isGlobalSettingModalVisible}
            onCancel={handleClose}
            onOk={handleOk}
            className={`global-setting-modal ${popconfirmVisible ? 'hidden' : 'auto'}`}
            width="84vw"
            footer={[
                <Button key="cancel" onClick={handleClose}>
                    关闭
                </Button>,
                <Popconfirm
                    key="submit"
                    title="已有预约项目的日期无法取消，请确认是否修改设置!"
                    visible={popconfirmVisible}
                    onCancel={() => setPopconfirmVisible(false)}
                    onConfirm={handleConfirm}
                    okText="确定"
                    cancelText="取消"
                >
                    <Button type="primary" onClick={handleOk}>
                        保存
                    </Button>
                </Popconfirm>,
            ]}
        >
            <Form
                form={form}
                onValuesChange={handleValuesChange}
                initialValues={{
                    timeSlot: 30,
                }}
                style={{ height: 612, overflowY: 'auto' }}
            >
                <Row className="global-setting-row">
                    <Col span={4} className="setting-desc">
                        常规排班
                    </Col>
                </Row>
                <Row className="global-setting-content">
                    <Col span={24} className="visit-settings">
                        <table className="visit-settings-table" cellCollapse="collapse">
                            <thead>
                                <tr>
                                    <td width={56}>日期</td>
                                    {WEEK_DAYS.map((day) => (
                                        <td key={day.key}>{day.label}</td>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ textAlign: 'center' }}>
                                    <td style={{ backgroundColor: '#f5f6fa' }}>手术状态</td>
                                    {WEEK_DAYS.map((day) => (
                                        <td key={day.key}>
                                            <Form.Item name={`${day.key}-attendanceSet`}>
                                                <Select placeholder="请选择" options={options} />
                                            </Form.Item>
                                        </td>
                                    ))}
                                </tr>
                                <tr>
                                    <td style={{ backgroundColor: '#f5f6fa' }}>开放手术项目</td>
                                    {WEEK_DAYS.map((day) => (
                                        <td key={day.key}>
                                            <Form.Item name={`${day.key}-surgery`}>
                                                <SingleCheckBox
                                                    type="multiple"
                                                    disabled={disabledMap[day.disabledKey]}
                                                    options={surgeryOptions}
                                                    onChange={onChange}
                                                    selectValue={get(data, `${day.key}SurgeryValue`)}
                                                />
                                            </Form.Item>
                                        </td>
                                    ))}
                                </tr>
                            </tbody>
                        </table>
                    </Col>
                </Row>
                <Row className="global-setting-row" style={{ marginTop: 12 }}>
                    <span className="setting-desc">开放预约范围：</span>
                    <div className="flex-div">
                        <span style={{ fontSize: 14 }}>患者可预约当前时间 至</span>
                        <Form.Item name="reservationTime" className="form-inline-item">
                            <Select placeholder="请选择">
                                <Option value={1}>1</Option>
                                <Option value={3}>3</Option>
                                <Option value={5}>5</Option>
                                <Option value={7}>7</Option>
                                <Option value={14}>14</Option>
                                <Option value={30}>30</Option>
                            </Select>
                        </Form.Item>
                        <span style={{ fontSize: 14 }}>天内的号源。</span>
                    </div>
                </Row>
                <Row className="global-setting-row">
                    <span className="setting-desc cancel-setting">取消预约设置：</span>
                    <div className="flex-div">
                        <span style={{ fontSize: 14 }}>患者在预约时间</span>
                        <Form.Item name="cancelReservation" className="form-inline-item">
                            <Select placeholder="请选择">
                                <Option value={0}>0</Option>
                                <Option value={1}>1</Option>
                                <Option value={6}>6</Option>
                                <Option value={12}>12</Option>
                                <Option value={24}>24</Option>
                                <Option value={48}>48</Option>
                            </Select>
                        </Form.Item>
                        <span style={{ fontSize: 14 }}>小时前可取消号源。</span>
                    </div>
                </Row>
                <Row className="global-setting-row">
                    <span className="setting-desc cancel-setting">预约时间段设置：</span>
                    <Form.Item name="timeSlot" label="快速分配" className="form-inline-item">
                        <Select
                            placeholder="请选择"
                            style={{ width: 186 }}
                            options={[
                                { value: 10, label: '按照10分钟分配' },
                                { value: 15, label: '按照15分钟分配' },
                                { value: 20, label: '按照20分钟分配' },
                                { value: 30, label: '按照30分钟分配' },
                                { value: 60, label: '按照60分钟分配' },
                            ]}
                        />
                    </Form.Item>
                    <Col span={24} className="times-period">
                        <div style={{ display: 'flex', marginLeft: 164 }}>
                            <ul>
                                <li>时间段（上午）</li>
                                {map(am, (item: any, index: number) => {
                                    return (
                                        <li key={index}>
                                            {item.periodStart}-{item.periodEnd}
                                        </li>
                                    );
                                })}
                            </ul>
                            <ul>
                                <li>时间段（下午）</li>
                                {map(pm, (item: any, index: number) => {
                                    return (
                                        <li key={index}>
                                            {item.periodStart}-{item.periodEnd}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </Col>
                    <Col span={24}>
                        <span style={{ color: '#999', fontSize: 12, marginLeft: 168 }}>
                            温馨提示：修改时间段时，只针对当天之后未产生预约的日期；已存在预约的不会被覆盖
                        </span>
                    </Col>
                </Row>
                <Row className="global-setting-row">
                    <span className="setting-desc cancel-setting">每个时间段可预约总号源数量：</span>
                    <Form.Item name="numOfPeriod" className="form-inline-item">
                        <AutoComplete
                            placeholder="请输入"
                            style={{ width: 120 }}
                            suffixIcon="个"
                            options={[{ value: '5' }, { value: '10' }, { value: '15' }, { value: '20' }]}
                        />
                    </Form.Item>
                </Row>
            </Form>
            {popconfirmVisible && <div className="masking"></div>}
        </Modal>
    )
}

export default GlobalSettingModal
