// 菜单项基类，处理 DOM 渲染、事件绑定和 active 状态更新
import type { Editor } from '@tiptap/core'
import type { MenuItemConfig } from '../../types'
import { t } from '../../i18n'

export abstract class BaseMenuItem implements MenuItemConfig {
  abstract name: string
  abstract icon: string
  abstract title: string
  abstract group: string

  protected button: HTMLButtonElement | null = null
  protected active = false
  protected editor: Editor | null = null

  /** 设置关联的编辑器实例 */
  setEditor(editor: Editor): void {
    this.editor = editor
  }

  /** 渲染为按钮 DOM，添加到容器中 */
  render(container: HTMLElement): void {
    this.button = document.createElement('button')
    this.button.className = 'fsdx-toolbar-item'
    this.button.title = t(this.title)
    this.button.setAttribute('data-toolbar-item', this.name)
    this.button.innerHTML = this.icon
    this.button.addEventListener('click', (e) => this.handleClick(e))
    this.applyStyles()
    container.appendChild(this.button)
  }

  protected applyStyles(): void {
    if (!this.button) return
    Object.assign(this.button.style, {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 'var(--fsdx-toolbar-item-size)',
      height: 'var(--fsdx-toolbar-item-size)',
      border: 'none',
      borderRadius: 'var(--fsdx-toolbar-item-radius)',
      background: 'transparent',
      color: 'var(--fsdx-text)',
      cursor: 'pointer',
      padding: '0',
      flexShrink: '0',
      transition: 'background 0.15s, color 0.15s',
    })
    this.button.addEventListener('mouseenter', () => {
      if (this.button && !this.active) {
        this.button.style.background = 'var(--fsdx-toolbar-item-hover-bg)'
      }
    })
    this.button.addEventListener('mouseleave', () => {
      if (this.button && !this.active) {
        this.button.style.background = 'transparent'
      }
    })
  }

  abstract update(editor: Editor): void

  protected setActive(active: boolean): void {
    this.active = active
    if (!this.button) return
    if (active) {
      this.button.style.background = 'var(--fsdx-menu-active-bg)'
      this.button.style.color = 'var(--fsdx-menu-active-text)'
    } else {
      this.button.style.background = 'transparent'
      this.button.style.color = 'var(--fsdx-text)'
    }
  }

  /** 获取按钮 DOM 用于面板定位 */
  getButton(): HTMLElement | null {
    return this.button
  }

  protected abstract handleClick(e: MouseEvent): void

  destroy(): void {
    if (this.button && this.button.parentNode) {
      this.button.parentNode.removeChild(this.button)
    }
    this.button = null
  }
}
