// i18n 国际化管理器
import zhCN from './zh-CN'
import enUS from './en-US'
import type { Locale } from '../types'

/** 翻译函数，获取 key 对应文本 */
export type TFunction = (key: string) => string

const locales: Record<string, Locale> = {
  'zh-CN': zhCN,
  'en-US': enUS,
}

let currentLocale = 'zh-CN'

/** 获取当前翻译函数 */
export function t(key: string): string {
  const locale = locales[currentLocale]
  if (!locale) return key
  return locale[key] ?? key
}

/** 设置当前语言 */
export function setLocale(locale: string): void {
  if (locales[locale]) {
    currentLocale = locale
  }
}

/** 获取当前语言 */
export function getLocale(): string {
  return currentLocale
}

/** 注册自定义语言包 */
export function registerLocale(locale: string, localeData: Locale): void {
  locales[locale] = localeData
}
