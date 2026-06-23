// 标题下拉菜单项
import { BaseMenuItem } from './BaseMenuItem'
import type { Editor } from '@tiptap/core'

const HEADING_LEVELS = [
  { level: 1, title: '标题1' },
  { level: 2, title: '标题2' },
  { level: 3, title: '标题3' },
  { level: 4, title: '标题4' },
  { level: 5, title: '标题5' },
  { level: 6, title: '标题6' },
  { level: 0, title: '正文' },
] as const

export class HeadingMenu extends BaseMenuItem {
  name = 'heading'
  group = 'paragraph'
  title = '标题'
  icon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v16"/><path d="M18 4v16"/><line x1="6" y1="12" x2="18" y2="12"/></svg>'

  private dropdown: HTMLElement | null = null
  private dropdownVisible = false

  update(editor: Editor): void {
    const activeLevel = [1, 2, 3, 4, 5, 6].find((l) =>
      editor.isActive('heading', { level: l })
    )
    this.setActive(!!activeLevel)
  }

  protected handleClick(e: MouseEvent): void {
    e.stopPropagation()
    if (this.dropdownVisible) {
      this.hideDropdown()
    } else {
      this.showDropdown()
    }
  }

  private showDropdown(): void {
    if (!this.button) return
    this.hideDropdown()

    this.dropdown = document.createElement('div')
    this.dropdown.className = 'fsdx-heading-dropdown'
    Object.assign(this.dropdown.style, {
      position: 'fixed',
      background: 'var(--fsdx-dropdown-bg)',
      border: '1px solid var(--fsdx-panel-border)',
      borderRadius: 'var(--fsdx-dropdown-radius)',
      boxShadow: 'var(--fsdx-panel-shadow)',
      padding: '4px',
      minWidth: '120px',
      zIndex: '1000',
    })

    const rect = this.button.getBoundingClientRect()
    this.dropdown.style.left = `${rect.left}px`
    this.dropdown.style.top = `${rect.bottom + 4}px`

    HEADING_LEVELS.forEach(({ level, title: itemTitle }) => {
      const item = document.createElement('div')
      item.textContent = itemTitle
      Object.assign(item.style, {
        padding: '6px 12px',
        cursor: 'pointer',
        fontSize: level === 0 ? '14px' : `${26 - level * 2}px`,
        fontWeight: level > 0 ? '600' : '400',
        color: 'var(--fsdx-text)',
        borderRadius: '4px',
        lineHeight: '1.4',
      })
      item.addEventListener('mouseenter', () => {
        item.style.background = 'var(--fsdx-dropdown-hover-bg)'
      })
      item.addEventListener('mouseleave', () => {
        item.style.background = ''
      })
      item.addEventListener('click', () => {
        if (level === 0) {
          this.editor?.chain().focus().setParagraph().run()
        } else {
          this.editor?.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 | 4 | 5 | 6 }).run()
        }
        this.hideDropdown()
      })
      this.dropdown!.appendChild(item)
    })

    document.body.appendChild(this.dropdown)
    this.dropdownVisible = true

    setTimeout(() => {
      document.addEventListener('click', this.handleDocClick)
    }, 0)
  }

  private hideDropdown(): void {
    if (this.dropdown) {
      document.body.removeChild(this.dropdown)
      this.dropdown = null
    }
    this.dropdownVisible = false
    document.removeEventListener('click', this.handleDocClick)
  }

  private handleDocClick = (e: MouseEvent): void => {
    if (this.dropdown && !this.dropdown.contains(e.target as Node) && e.target !== this.button) {
      this.hideDropdown()
    }
  }

  destroy(): void {
    this.hideDropdown()
    super.destroy()
  }
}
