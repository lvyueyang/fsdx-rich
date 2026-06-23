// EditorCore，封装 @tiptap/core Editor 实例，管理扩展注册与生命周期
import { Editor } from '@tiptap/core'
import { getExtensions } from './extensions'
import type { EditorConfig } from '../types'

export class EditorCore {
  editor: Editor

  constructor(config: EditorConfig, bubbleMenuElement?: HTMLElement | null) {
    this.editor = new Editor({
      element: this.resolveElement(config.container),
      content: config.content || '',
      editable: !config.readonly,
      extensions: getExtensions({
        placeholder: config.placeholder,
        bubbleMenuElement,
      }),
      onUpdate: ({ editor }) => {
        config.onChange?.(editor.getHTML(), editor.getJSON())
      },
    })
  }

  /** 将 container 参数转为 DOM 元素 */
  private resolveElement(container: string | HTMLElement): HTMLElement {
    if (typeof container === 'string') {
      const el = document.querySelector(container)
      if (!el) {
        throw new Error(`容器不存在: ${container}`)
      }
      return el as HTMLElement
    }
    return container
  }

  /** 获取 HTML 内容 */
  getHTML(): string {
    return this.editor.getHTML()
  }

  /** 获取 JSON 内容 */
  getJSON(): object {
    return this.editor.getJSON()
  }

  /** 设置 HTML 内容 */
  setHTML(html: string): void {
    this.editor.commands.setContent(html)
  }

  /** 设置 JSON 内容 */
  setJSON(json: object): void {
    this.editor.commands.setContent(json)
  }

  /** 设置只读模式 */
  setReadonly(readonly: boolean): void {
    this.editor.setEditable(!readonly)
  }

  /** 获取底层 Editor 实例 */
  getEditor(): Editor {
    return this.editor
  }

  /** 销毁编辑器实例 */
  destroy(): void {
    this.editor.destroy()
  }
}
