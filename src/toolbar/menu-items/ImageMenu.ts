// 图片菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { ImagePanel } from '../panels/ImagePanel'

export class ImageMenu extends BaseMenuItem {
  name = 'image'
  group = 'insert'
  title = '插入图片'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>'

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
