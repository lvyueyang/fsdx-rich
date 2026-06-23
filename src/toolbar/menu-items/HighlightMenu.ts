// 背景色菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { ColorPicker } from '../panels/ColorPicker'

export class HighlightMenu extends BaseMenuItem {
  name = 'highlight'
  group = 'color'
  title = '背景色'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2 2.8-2.8 5.2 5.2a2 2 0 0 1 0 2.8L22 12z"/></svg>'

  private picker: ColorPicker | null = null

  update(_editor: Editor): void {}

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button) return

    if (!this.picker) {
      this.picker = new ColorPicker(true)
      this.picker.setOnSelect((color) => {
        if (color) {
          this.editor?.chain().focus().setHighlight({ color }).run()
        } else {
          this.editor?.chain().focus().unsetHighlight().run()
        }
      })
    }

    this.picker.toggle(this.button)
  }

  destroy(): void {
    this.picker?.destroy()
    super.destroy()
  }
}
