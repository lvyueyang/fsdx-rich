// 链接编辑浮层面板
import { DropdownPanel } from './DropdownPanel'
import { t } from '../../i18n'

export class LinkPanel extends DropdownPanel {
  /** 提交回调，返回 href 和 text */
  private onSubmit: ((href: string, text: string) => void) | null = null
  /** 取消链接回调 */
  private onRemove: (() => void) | null = null
  /** 当前链接地址 */
  private currentHref = ''
  /** 选中的文字 */
  private selectedText = ''

  constructor() {
    super()
    this.render()
  }

  /** 设置提交回调 */
  setOnSubmit(callback: (href: string, text: string) => void): void {
    this.onSubmit = callback
  }

  /** 设置取消链接回调 */
  setOnRemove(callback: () => void): void {
    this.onRemove = callback
  }

  /** 打开面板并设置初始值 */
  open(trigger: HTMLElement, href = '', text = ''): void {
    this.currentHref = href
    this.selectedText = text
    this.render()
    this.show(trigger)
  }

  /** 渲染面板 */
  private render(): void {
    this.panel.className = 'fsdx-link-panel'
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

    const hrefLabel = document.createElement('div')
    hrefLabel.textContent = t('链接地址')
    hrefLabel.style.cssText = 'font-size: 12px; color: var(--fsdx-text-secondary); margin-bottom: 4px;'

    const hrefInput = document.createElement('input')
    hrefInput.type = 'text'
    hrefInput.placeholder = t('请输入链接')
    hrefInput.value = this.currentHref
    hrefInput.style.cssText = `
      width: 100%;
      padding: 6px 10px;
      border: 1px solid var(--fsdx-input-border);
      border-radius: var(--fsdx-input-radius);
      font-size: 13px;
      background: var(--fsdx-input-bg);
      color: var(--fsdx-text);
      outline: none;
      box-sizing: border-box;
      margin-bottom: 8px;
    `

    const textLabel = document.createElement('div')
    textLabel.textContent = t('链接文字')
    textLabel.style.cssText = 'font-size: 12px; color: var(--fsdx-text-secondary); margin-bottom: 4px;'

    const textInput = document.createElement('input')
    textInput.type = 'text'
    textInput.value = this.selectedText
    textInput.style.cssText = `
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
    btnRow.style.cssText = 'display: flex; gap: 6px; justify-content: flex-end;'

    if (this.currentHref) {
      const removeBtn = document.createElement('button')
      removeBtn.textContent = t('取消链接')
      removeBtn.style.cssText = `
        padding: 4px 12px;
        border: 1px solid var(--fsdx-danger);
        border-radius: var(--fsdx-btn-radius);
        background: transparent;
        color: var(--fsdx-danger);
        cursor: pointer;
        font-size: 12px;
        margin-right: auto;
      `
      removeBtn.addEventListener('click', () => {
        this.onRemove?.()
        this.hide()
      })
      btnRow.appendChild(removeBtn)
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
      const href = hrefInput.value.trim()
      const text = textInput.value.trim()
      if (href) {
        this.onSubmit?.(href, text)
      }
      this.hide()
    })

    btnRow.appendChild(cancelBtn)
    btnRow.appendChild(confirmBtn)

    this.panel.appendChild(hrefLabel)
    this.panel.appendChild(hrefInput)
    this.panel.appendChild(textLabel)
    this.panel.appendChild(textInput)
    this.panel.appendChild(btnRow)
  }
}
