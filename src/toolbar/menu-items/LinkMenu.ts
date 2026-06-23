// 链接菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { LinkPanel } from '../panels/LinkPanel'

export class LinkMenu extends BaseMenuItem {
  name = 'link'
  group = 'insert'
  title = '插入链接'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'

  private panel: LinkPanel | null = null

  update(editor: Editor): void {
    this.setActive(editor.isActive('link'))
  }

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button || !this.editor) return

    const prevHref = this.editor.getAttributes('link').href || ''
    const { state } = this.editor
    const { from, to } = state.selection
    const selectedText = state.doc.textBetween(from, to, ' ')

    if (this.panel) {
      this.panel.destroy()
    }

    this.panel = new LinkPanel()
    this.panel.setOnSubmit((href, text) => {
      const attrs: { href: string; text?: string } = { href }
      if (text) {
        attrs.text = text
      }
      this.editor?.chain().focus().extendMarkRange('link').setLink(attrs).run()
    })
    this.panel.setOnRemove(() => {
      this.editor?.chain().focus().extendMarkRange('link').unsetLink().run()
    })
    this.panel.open(this.button, prevHref, selectedText)
  }

  destroy(): void {
    this.panel?.destroy()
    super.destroy()
  }
}
