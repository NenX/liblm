import type { IMchc_FormDescriptions_Field } from "@lm_fe/service";
import type { AnyObject } from "@lm_fe/utils";
import type { ColProps, TableColumnsType, TableProps } from "antd";
import type { SpinSize } from "antd/es/spin";
import type { ECharts } from "echarts";
import type { CSSProperties, HTMLAttributes, Key } from "react";
import type { IBF_Default } from "src/components/BF_Form/types";

export type TDynInputType =
  | 'tabs'
  | 'segs'
  | 'table'
  | 'echarts'
  | 'title'
  | 'grid'
  | 'iframe'
  | 'baselist'

export interface IDynDataSourceConf {
  url: string
  method?: 'post' | 'get'
  /** 从响应中提取数据，默认直接使用 response.data */
  transform?: (response_data: any) => any
}

export interface IDynInputProps {
  /** BaseList 预设 */
  table_preset?: IBF_Default
  /** Table / BaseList 分页配置 */
  pagination?: TableProps<any>['pagination'] | false
  /** Table 列配置 */
  columns?: TableColumnsType<any>
  /** 组件 / 容器样式 */
  style?: CSSProperties
  size?: 'small' | 'middle' | 'large'
  /** iframe 地址 */
  src?: string
  /** Tabs items，具体由 antd Tabs 接管 */
  items?: any[]
  /** Segmented options，具体由 antd Segmented 接管 */
  options?: any[]
  /** 其它组件属性透传 */
  [key: string]: any
}

export type IDynContainerProps = HTMLAttributes<HTMLDivElement> & {
  /** 预留：加载动画尺寸 */
  size?: SpinSize
}

export interface IDynConfItem {
  /** React key，未设置时按数组下标生成 */
  key?: Key
  colProps?: ColProps
  title?: string
  inputType?: TDynInputType

  dataSource?: IDynDataSourceConf
  containerProps?: IDynContainerProps
  inputProps?: IDynInputProps
  children?: IDynConfItem[]

  searchConfig?: IMchc_FormDescriptions_Field[]
  hide_search?: boolean
  initialSearchValue?: () => AnyObject
  render?(data?: AnyObject, echart?: ECharts): any
}