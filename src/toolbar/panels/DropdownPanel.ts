// 通用下拉面板基类，管理弹出位置和显示/隐藏
export class DropdownPanel {
  /** 面板 DOM 容器 */
  protected panel: HTMLDivElement
  /** 面板是否可见 */
  protected visible = false
  /** 触发按钮元素 */
  protected trigger: HTMLElement | null = null

  constructor() {
    this.panel = document.createElement('div')
    this.panel.className = 'fsdx-panel'
    this.panel.style.display = 'none'
    document.body.appendChild(this.panel)
  }

  /** 显示面板，定位到触发按钮下方 */
  show(trigger: HTMLElement): void {
    this.hide()
    this.trigger = trigger
    const rect = trigger.getBoundingClientRect()
    this.panel.style.display = 'block'
    this.panel.style.position = 'fixed'
    this.panel.style.left = `${rect.left}px`
    this.panel.style.top = `${rect.bottom + 4}px`
    this.panel.style.zIndex = '1000'
    this.visible = true

    // 延迟绑定 document 点击关闭，避免立即触发
    setTimeout(() => {
      document.addEventListener('click', this.handleDocumentClick)
    }, 0)
  }

  /** 隐藏面板 */
  hide(): void {
    this.panel.style.display = 'none'
    this.visible = false
    document.removeEventListener('click', this.handleDocumentClick)
  }

  /** 切换显示/隐藏 */
  toggle(trigger: HTMLElement): void {
    if (this.visible && this.trigger === trigger) {
      this.hide()
    } else {
      this.show(trigger)
    }
  }

  /** 判断是否显示中 */
  isVisible(): boolean {
    return this.visible
  }

  /** 销毁面板 */
  destroy(): void {
    this.hide()
    if (this.panel.parentNode) {
      this.panel.parentNode.removeChild(this.panel)
    }
  }

  /** 文档点击处理，点击面板外部时关闭 */
  private handleDocumentClick = (e: MouseEvent): void => {
    if (!this.panel.contains(e.target as Node) && e.target !== this.trigger) {
      this.hide()
    }
  }
}
