// 视频菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'
import { VideoPanel } from '../panels/VideoPanel'
import { icons } from '../icons'

export class VideoMenu extends BaseMenuItem {
  name = 'video'
  group = 'insert'
  title = '插入视频'
  icon = icons.video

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
