// 图片菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { ImagePanel } from '../panels/ImagePanel'
import { icons } from '../icons'

export class ImageMenu extends BaseMenuItem {
  name = 'image'
  group = 'insert'
  title = '插入图片'
  icon = icons.image

  private panel: ImagePanel | null = null
  /** 外部上传回调 */
  private uploadCallback: ((file: File) => Promise<string>) | null = null

  setUploadCallback(cb: (file: File) => Promise<string>): void {
    this.uploadCallback = cb
  }

  update(_editor: Editor): void {}

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button || !this.editor) return

    if (!this.panel) {
      this.panel = new ImagePanel()
      this.panel.setOnInsert((src, alt) => {
        this.editor?.chain().focus().setImage({ src, alt }).run()
      })
      if (this.uploadCallback) {
        this.panel.setOnUpload(this.uploadCallback)
      }
    }

    this.panel.toggle(this.button)
  }

  destroy(): void {
    this.panel?.destroy()
    super.destroy()
  }
}
