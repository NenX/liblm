import { get_echarat, OkButton } from "@lm_fe/components_m";
import { mchcLogger } from "@lm_fe/env";
import { use_provoke } from "@lm_fe/provoke";
import { AnyObject, expect_array, ICommonOption, isEmpty, safeExec } from "@lm_fe/utils";
import { Alert, Button, Col, Empty, Form, FormInstance, Row, Segmented, Spin, Statistic, Table, Tabs } from "antd";
import type { ECharts } from "echarts";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { MyBaseList, MyBaseList_FormSection } from "src/components";
import type { IDynConfItem, TDynInputType } from "./types";
import { use_dataSource } from "./use_dataSource";

const EMPTY_CONF: IDynConfItem[] = []

function Error_Hint({ error, onRetry }: { error?: unknown; onRetry?: () => void }) {
  if (!error) return null
  const raw = (error as any)?.msg ?? (error as any)?.message
  const text = typeof raw === 'string' && raw ? raw : '数据加载失败'
  return <Alert
    type="error"
    showIcon
    style={{ marginBottom: 6 }}
    message={text}
    action={onRetry ? <Button size="small" onClick={onRetry}>重试</Button> : undefined}
  />
}

function Search_Render({ conf_item, form, loading, onFinish }: { conf_item: IDynConfItem, form: FormInstance, loading?: boolean, onFinish: (data?: AnyObject) => void }) {
  const { searchConfig, hide_search } = conf_item
  const initial_values = useMemo(() => safeExec(conf_item.initialSearchValue) ?? {}, [conf_item.initialSearchValue])
  if (!searchConfig || isEmpty(searchConfig) || hide_search) return null
  return <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', flexWrap: 'wrap', width: '100%', minWidth: 0 }}>
    <Form size="small" onFinish={onFinish} initialValues={initial_values} form={form} layout="inline" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', alignItems: 'center', gap: '4px 4px', marginBottom: 2, minWidth: 0 }} >
      <MyBaseList_FormSection config={searchConfig} />
      <OkButton type='primary' htmlType='submit' btn_text='确认' loading={loading} />
    </Form>
  </div>
}

function Tabs_Render({ conf_item }: { conf_item: IDynConfItem }) {
  const { inputProps = {}, children } = conf_item
  const items = expect_array(children).map((item, index) => ({
    label: item.title,
    key: String(item.key ?? item.title ?? index),
    children: <Dyn_Render isLeaf conf={item.children} />
  }))
  return <Tabs {...inputProps} items={items} />
}

function Segs_Render({ conf_item }: { conf_item: IDynConfItem }) {
  const { inputProps = {}, children } = conf_item
  const items = expect_array(children)
  const [target, set_target] = useState<string | undefined>(items[0]?.title)

  useEffect(() => {
    if (!items.some(item => item.title === target)) set_target(items[0]?.title)
  }, [items, target])

  const options = items.map(item => item.title).filter((title): title is string => Boolean(title))
  const active_item = items.find(item => item.title === target)

  return <>
    <Segmented {...inputProps} style={{ marginBottom: 6, ...inputProps.style }} value={target} onChange={value => set_target(value as string)} options={options} />
    {active_item ? <Dyn_Render key={String(active_item.key ?? active_item.title)} isLeaf conf={active_item.children} /> : null}
  </>
}

function Title_Render({ conf_item }: { conf_item: IDynConfItem }) {
  const { render } = conf_item
  const { data, loading, error, data_fetch, refresh } = use_dataSource(conf_item)
  const [form] = Form.useForm()
  const on_search = useCallback((search?: AnyObject) => { data_fetch(search) }, [data_fetch])
  const arr = expect_array<ICommonOption>(safeExec(render, data))

  return <>
    <Search_Render conf_item={conf_item} form={form} loading={loading} onFinish={on_search} />
    <Error_Hint error={error} onRetry={refresh} />
    <Spin spinning={loading}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8 }}>
        {
          arr.map((item, index) => {
            return <Statistic
              key={index}
              title={item.label}
              value={item.value}
              style={{ textAlign: 'center' }}
            />
          })
        }
      </div>
    </Spin>
  </>
}

function Grid_Render({ conf_item }: { conf_item: IDynConfItem }) {
  return <Dyn_Render isLeaf conf={conf_item.children} />
}

function Table_Render({ conf_item }: { conf_item: IDynConfItem }) {
  const { inputProps = {}, render } = conf_item
  const [form] = Form.useForm()
  const { data, loading, error, data_fetch, refresh } = use_dataSource(conf_item)
  const on_search = useCallback((search?: AnyObject) => { data_fetch(search) }, [data_fetch])
  const result = safeExec(render, data) ?? (Array.isArray(data) ? data : undefined)

  return <>
    <Search_Render conf_item={conf_item} form={form} loading={loading} onFinish={on_search} />
    <Error_Hint error={error} onRetry={refresh} />
    <Table {...inputProps} dataSource={result} loading={loading || inputProps.loading} />
  </>
}

function IFrameRender({ conf_item }: { conf_item: IDynConfItem }) {
  const { inputProps = {} } = conf_item
  const bg_color = use_provoke(s => s.sys_theme.bg_color)
  const { style = {}, src, onLoad, onError, ...others } = inputProps
  const { height, width, ...iframe_style } = style
  const [iframe_state, set_iframe_state] = useState<{ src?: string, status: 'loading' | 'loaded' | 'error' }>({
    src,
    status: src ? 'loading' : 'loaded',
  })

  const loading = Boolean(src) && (iframe_state.src !== src || iframe_state.status === 'loading')
  const error = Boolean(src) && iframe_state.src === src && iframe_state.status === 'error'

  return <div style={{
    position: 'relative',
    boxSizing: 'border-box',
    minWidth: 0,
    width: width ?? '100%',
    height: height ?? '100%',
    minHeight: height === undefined ? 150 : undefined,
  }}>
    <iframe
      title={conf_item.title ?? 'dyn-iframe'}
      src={src}
      loading="lazy"
      style={{ border: 'none', width: '100%', height: '100%', padding: 0, margin: 0, ...iframe_style }}
      {...others}
      onLoad={event => {
        set_iframe_state({ src, status: 'loaded' })
        onLoad?.(event)
      }}
      onError={event => {
        set_iframe_state({ src, status: 'error' })
        onError?.(event)
      }}
    />
    {
      loading
        ? <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: bg_color }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <Spin size="large" />
            <span style={{ color: '#666' }}>加载中...</span>
          </div>
        </div>
        : null
    }
    {
      error
        ? <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: bg_color }}>
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="页面加载失败" />
        </div>
        : null
    }
  </div>
}

function Echart_Render({ conf_item }: { conf_item: IDynConfItem }) {
  const { inputProps = {}, render } = conf_item
  const el_ref = useRef<HTMLDivElement>(null)
  const chart_ref = useRef<ECharts>()
  const resize_cleanup_ref = useRef<() => void>()
  const data_ref = useRef<AnyObject>()
  const render_ref = useRef(render)

  const [form] = Form.useForm()
  const { data, loading, error, data_fetch, refresh } = use_dataSource(conf_item)
  data_ref.current = data
  render_ref.current = render

  const on_search = useCallback((search?: AnyObject) => { data_fetch(search) }, [data_fetch])

  // 只初始化一次，避免数据刷新时反复 init 造成实例泄漏
  useEffect(() => {
    let cancelled = false
    get_echarat().then(echarts => {
      if (cancelled || !el_ref.current) return
      const instance = echarts.init(el_ref.current)
      chart_ref.current = instance

      if (typeof ResizeObserver !== 'undefined') {
        const observer = new ResizeObserver(() => instance.resize())
        observer.observe(el_ref.current)
        resize_cleanup_ref.current = () => observer.disconnect()
      } else {
        const on_resize = () => instance.resize()
        window.addEventListener('resize', on_resize)
        resize_cleanup_ref.current = () => window.removeEventListener('resize', on_resize)
      }

      // echarts 异步加载完成时，数据可能已经先返回
      if (data_ref.current) safeExec(render_ref.current, data_ref.current, instance)
    }).catch(error => mchcLogger.error('dyn echarts load failed', error))

    return () => {
      cancelled = true
      resize_cleanup_ref.current?.()
      resize_cleanup_ref.current = undefined
      chart_ref.current?.dispose()
      chart_ref.current = undefined
    }
  }, [])

  useEffect(() => {
    const chart = chart_ref.current
    if (!chart) return
    if (!data) {
      chart.clear()
      return
    }
    if (render) safeExec(render, data, chart)
    else chart.setOption(data as any, true)
  }, [data, render])

  return <>
    <Search_Render conf_item={conf_item} form={form} loading={loading} onFinish={on_search} />
    <Error_Hint error={error} onRetry={refresh} />
    <Spin spinning={loading}>
      <div style={{ position: 'relative', width: '100%' }}>
        <div ref={el_ref} {...inputProps} style={{ width: '100%', minHeight: inputProps.style?.height ? undefined : 200, boxSizing: 'border-box', ...inputProps.style }}></div>
        {
          !data && !loading
            ? <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
              <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
            </div>
            : null
        }
      </div>
    </Spin>
  </>
}

function BaseList_Render({ conf_item }: { conf_item: IDynConfItem }) {
  const { inputProps = {}, } = conf_item
  const { table_preset, ...others } = inputProps
  return <MyBaseList table_preset={table_preset} {...others} />
}

const RENDER_MAP: Record<TDynInputType, React.ComponentType<{ conf_item: IDynConfItem }>> = {
  tabs: Tabs_Render,
  segs: Segs_Render,
  table: Table_Render,
  echarts: Echart_Render,
  title: Title_Render,
  grid: Grid_Render,
  iframe: IFrameRender,
  baselist: BaseList_Render,
}

const Node_Render = React.memo(function Node_Render({ conf_item }: { conf_item: IDynConfItem }) {
  const Renderer = conf_item.inputType ? RENDER_MAP[conf_item.inputType] : undefined
  return Renderer ? <Renderer conf_item={conf_item} /> : null
})

export const Dyn_Render = React.memo(function Dyn_Render(props: { conf?: IDynConfItem[], isLeaf?: boolean }) {
  const { conf = EMPTY_CONF, isLeaf } = props
  const bg_color = use_provoke(s => s.sys_theme.bg_color)

  return <Row style={{
    width: '100%',
    height: isLeaf ? 'unset' : '100%', overflowY: isLeaf ? 'unset' : 'auto'
  }} gutter={[6, 6]} >
    {
      conf.map((item, index) => {
        const { style: col_style = {}, ...col_props } = item.colProps ?? {}
        const { style: container_style, size: _size, ...container_props } = item.containerProps ?? {}
        return <Col key={String(item.key ?? index)} {...col_props} style={col_style}>
          <div {...container_props} style={{ boxSizing: 'border-box', minWidth: 0, background: bg_color, overflowY: 'auto', overflowX: 'hidden', padding: '0 2px', ...container_style }}>
            <Node_Render conf_item={item} />
          </div>
        </Col>
      })
    }
  </Row>
})