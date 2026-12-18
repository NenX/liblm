import { FormSectionForm } from '@lm_fe/components_m'
import { mchcEvent, mchcUtils } from '@lm_fe/env'
import { BF_Wrap2 } from '@lm_fe/pages'
import { SMchc_Doctor } from '@lm_fe/service'
import React, { useEffect } from 'react'
import { IInitial_Tab_props } from '../../types'

export default function JWS(props: IInitial_Tab_props) {
    const { form, active, set_disabled_save, disabled_save } = props

    const pregnancyId = mchcUtils.single_id()

    const { Wrap, config } = BF_Wrap2(
        { default_conf: { title: '门诊-孕产史', tableColumns: () => import('./config') } },
        { ...props },
    )

    useEffect(() => {
        if (active) {
            SMchc_Doctor.getPregnacymh(pregnancyId).then((v) => {
              set_disabled_save?.(v.isBanned)
                form.setFieldsValue(v)
            })
        }

        return () => {}
    }, [active])

    return (
        <Wrap>
            <FormSectionForm
                disableAll={disabled_save}
                bf_config={config}
                onValuesChange={(changedValues) => {}}
                onFinish={(v) => {
                    SMchc_Doctor.updatePregnacymh(v).then((data) => {
                        form.setFieldsValue(data)
                        mchcEvent.emit('outpatient', { type: '刷新头部' })
                    })
                }}
                form={form}
            />
        </Wrap>
    )
}
Object.assign(JWS, {
    Title: '孕产史',
    tmp: true,
})
