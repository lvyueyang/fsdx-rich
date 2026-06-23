// 视频菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { VideoPanel } from '../panels/VideoPanel'

export class VideoMenu extends BaseMenuItem {
  name = 'video'
  group = 'insert'
  title = '插入视频'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>'

  private panel: VideoPanel | null = null
  private uploadCallback: ((file: File) => Promise<string>) | null = null

  setUploadCallback(cb: (file: File) => Promise<string>): void {
    this.uploadCallback = cb
  }

  update(_editor: Editor): void {}

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (!this.button || !this.editor) return

    if (!this.panel) {
      this.panel = new VideoPanel()
      this.panel.setOnInsert((src) => {
        this.editor?.chain().focus().setVideo({ src }).run()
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
