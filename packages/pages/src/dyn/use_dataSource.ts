import { tranform_query_data } from "@lm_fe/components_m";
import { mchcLogger } from "@lm_fe/env";
import { AnyObject, request, safeExec } from "@lm_fe/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import type { IDynConfItem } from "./types";

export interface IUseDataSourceResult<T = AnyObject> {
  data?: T
  loading: boolean
  error?: unknown
  /** 主动取数，不传 search 时重新读取 initialSearchValue */
  data_fetch(search?: AnyObject): Promise<T | undefined>
  /** 使用上一次搜索条件刷新，没有搜索条件时重新读取 initialSearchValue */
  refresh(): Promise<T | undefined>
}

function is_cancel_error(error: any) {
  return error?.name === 'CanceledError'
    || error?.name === 'AbortError'
    || error?.code === 'ERR_CANCELED'
    || error?.error?.name === 'CanceledError'
    || error?.error?.name === 'AbortError'
    || error?.error?.code === 'ERR_CANCELED'
}

/**
 * dyn 配置项通用取数逻辑：
 * - loading / error 状态
 * - 组件卸载或重复请求时丢弃旧响应，避免竞态
 * - 通过 AbortController 取消上一次未完成请求
 */
export function use_dataSource<T = AnyObject>(conf_item: IDynConfItem): IUseDataSourceResult<T> {
  const [data, set_data] = useState<T>()
  const [loading, set_loading] = useState(false)
  const [error, set_error] = useState<unknown>()

  const seq_ref = useRef(0)
  const abort_ref = useRef<AbortController>()
  const last_search_ref = useRef<AnyObject>()

  const data_fetch = useCallback(async (search?: AnyObject) => {
    const { url, method = 'get', transform } = conf_item.dataSource ?? {}

    seq_ref.current += 1
    const current_seq = seq_ref.current
    abort_ref.current?.abort()
    abort_ref.current = undefined

    if (!url) {
      set_data(undefined)
      set_loading(false)
      set_error(undefined)
      return
    }

    if (search !== undefined) last_search_ref.current = search

    const controller = typeof AbortController === 'undefined' ? undefined : new AbortController()
    abort_ref.current = controller
    set_loading(true)
    set_error(undefined)

    try {
      const search_raw = search !== undefined ? search : safeExec(conf_item.initialSearchValue)
      const search_obj = tranform_query_data(search_raw, conf_item.searchConfig)
      mchcLogger.log('dyn search', { url, search_raw, search_obj })

      const res = method === 'get'
        ? await request.get<T>(url, { params: search_obj, showMsg: false, signal: controller?.signal })
        : await request.post<T>(url, search_obj, { showMsg: false, signal: controller?.signal })

      if (current_seq !== seq_ref.current) return

      const next_data = (transform ? transform(res.data) : res.data) as T
      set_data(next_data)
      return next_data
    } catch (e) {
      if (current_seq !== seq_ref.current || is_cancel_error(e)) return
      mchcLogger.error('dyn data fetch failed', { url, error: e })
      set_error(e)
    } finally {
      if (current_seq === seq_ref.current) set_loading(false)
    }
  }, [conf_item])

  const refresh = useCallback(() => data_fetch(last_search_ref.current), [data_fetch])

  useEffect(() => {
    data_fetch()
    return () => {
      seq_ref.current += 1
      abort_ref.current?.abort()
      abort_ref.current = undefined
    }
  }, [data_fetch])

  return { data, loading, error, data_fetch, refresh }
}