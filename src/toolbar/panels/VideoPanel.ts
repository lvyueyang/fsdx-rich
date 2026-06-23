// 视频插入浮层面板
import { DropdownPanel } from './DropdownPanel'
import { t } from '../../i18n'

export class VideoPanel extends DropdownPanel {
  private onInsert: ((src: string) => void) | null = null
  private onUpload: ((file: File) => Promise<string>) | null = null

  constructor() {
    super()
    this.render()
  }

  setOnInsert(callback: (src: string) => void): void {
    this.onInsert = callback
  }

  setOnUpload(callback: (file: File) => Promise<string>): void {
    this.onUpload = callback
  }

  private render(): void {
    this.panel.className = 'fsdx-video-panel'
    this.panel.style.cssText = `
      display: none;
      background: var(--fsdx-panel-bg);
      border: 1px solid var(--fsdx-panel-border);
      border-radius: var(--fsdx-panel-radius);
      padding: 12px;
      box-shadow: var(--fsdx-panel-shadow);
      min-width: 280px;
    `

    this.panel.innerHTML = ''

    const urlLabel = document.createElement('div')
    urlLabel.textContent = t('视频地址')
    urlLabel.style.cssText = 'font-size: 12px; color: var(--fsdx-text-secondary); margin-bottom: 4px;'

    const urlInput = document.createElement('input')
    urlInput.type = 'text'
    urlInput.placeholder = t('请输入视频地址')
    urlInput.style.cssText = `
      width: 100%;
      padding: 6px 10px;
      border: 1px solid var(--fsdx-input-border);
      border-radius: var(--fsdx-input-radius);
      font-size: 13px;
      background: var(--fsdx-input-bg);
      color: var(--fsdx-text);
      outline: none;
      box-sizing: border-box;
      margin-bottom: 10px;
    `

    const btnRow = document.createElement('div')
    btnRow.style.cssText = 'display: flex; gap: 6px; justify-content: flex-end; align-items: center;'

    if (this.onUpload) {
      const fileInput = document.createElement('input')
      fileInput.type = 'file'
      fileInput.accept = 'video/*'
      fileInput.style.display = 'none'

      const uploadBtn = document.createElement('button')
      uploadBtn.textContent = t('上传视频')
      uploadBtn.style.cssText = `
        padding: 4px 12px;
        border: 1px solid var(--fsdx-border);
        border-radius: var(--fsdx-btn-radius);
        background: var(--fsdx-btn-bg);
        color: var(--fsdx-text);
        cursor: pointer;
        font-size: 12px;
        margin-right: auto;
      `
      uploadBtn.addEventListener('click', () => fileInput.click())
      fileInput.addEventListener('change', async () => {
        const file = fileInput.files?.[0]
        if (file && this.onUpload) {
          try {
            const src = await this.onUpload(file)
            urlInput.value = src
          } catch {
            // 上传失败静默处理
          }
        }
      })
      btnRow.appendChild(uploadBtn)
      this.panel.appendChild(fileInput)
    }

    const cancelBtn = document.createElement('button')
    cancelBtn.textContent = t('取消')
    cancelBtn.style.cssText = `
      padding: 4px 12px;
      border: 1px solid var(--fsdx-border);
      border-radius: var(--fsdx-btn-radius);
      background: var(--fsdx-btn-bg);
      color: var(--fsdx-text);
      cursor: pointer;
      font-size: 12px;
    `
    cancelBtn.addEventListener('click', () => this.hide())

    const confirmBtn = document.createElement('button')
    confirmBtn.textContent = t('确认')
    confirmBtn.style.cssText = `
      padding: 4px 12px;
      border: none;
      border-radius: var(--fsdx-btn-radius);
      background: var(--fsdx-btn-primary-bg);
      color: var(--fsdx-btn-primary-text);
      cursor: pointer;
      font-size: 12px;
    `
    confirmBtn.addEventListener('click', () => {
      const src = urlInput.value.trim()
      if (src) {
        this.onInsert?.(src)
      }
      this.hide()
    })

    btnRow.appendChild(cancelBtn)
    btnRow.appendChild(confirmBtn)

    this.panel.appendChild(urlLabel)
    this.panel.appendChild(urlInput)
    this.panel.appendChild(btnRow)
  }
}
