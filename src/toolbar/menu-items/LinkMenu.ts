// 链接菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { LinkPanel } from '../panels/LinkPanel'
import { icons } from '../icons'

export class LinkMenu extends BaseMenuItem {
  name = 'link'
  group = 'insert'
  title = '插入链接'
  icon = icons.link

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
