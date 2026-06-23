// 文字颜色菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { ColorPicker } from '../panels/ColorPicker'

export class ColorMenu extends BaseMenuItem {
  name = 'color'
  group = 'color'
  title = '文字颜色'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l5.5 13.5H6.5L12 2z"/><path d="M8.5 10.5h7"/><circle cx="12" cy="19" r="2" fill="currentColor" stroke="none"/></svg>'

  private picker: ColorPicker | null = null

  update(_editor: Editor): void {}

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button) return

    if (!this.picker) {
      this.picker = new ColorPicker()
      this.picker.setOnSelect((color) => {
        if (color) {
          this.editor?.chain().focus().setColor(color).run()
        } else {
          this.editor?.chain().focus().unsetColor().run()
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
