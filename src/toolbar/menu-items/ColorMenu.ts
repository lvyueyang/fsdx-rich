// 文字颜色菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { ColorPicker } from '../panels/ColorPicker'
import { icons } from '../icons'

export class ColorMenu extends BaseMenuItem {
  name = 'color'
  group = 'color'
  title = '文字颜色'
  icon = icons.color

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
