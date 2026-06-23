// 气泡菜单 DOM UI 管理器，创建按钮并同步 editor 状态
import type { Editor } from '@tiptap/core'
import { ColorPicker } from '../panels/ColorPicker'
import { LinkPanel } from '../panels/LinkPanel'
import { t } from '../../i18n'
import type { BubbleMenuConfig } from '../../types'
import { icons } from '../icons'

interface BubbleButtonDef {
  name: string
  title: string
  icon: string
}

const ALL_BUBBLE_BUTTONS: BubbleButtonDef[] = [
  { name: 'bold', title: '加粗', icon: icons.bold },
  { name: 'italic', title: '斜体', icon: icons.italic },
  { name: 'underline', title: '下划线', icon: icons.underline },
  { name: 'strike', title: '删除线', icon: icons.strike },
  { name: 'code', title: '行内代码', icon: icons.code },
  { name: 'link', title: '插入链接', icon: icons.link },
  { name: 'color', title: '文字颜色', icon: icons.color },
  { name: 'highlight', title: '背景色', icon: icons.highlight },
]

const TOGGLE_NAMES = new Set(['bold', 'italic', 'underline', 'strike', 'code'])

export class BubbleMenuUI {
  private element: HTMLDivElement
  private editor: Editor | null = null
  private buttons = new Map<string, HTMLButtonElement>()
  private items: BubbleButtonDef[]
  private colorPicker: ColorPicker | null = null
  private highlightPicker: ColorPicker | null = null
  private linkPanel: LinkPanel | null = null

  constructor(config?: BubbleMenuConfig) {
    this.items = this.resolveItems(config)
    this.element = document.createElement('div')
    this.element.className = 'fsdx-bubble-menu'
    this.applyStyles()
    this.createButtons()
  }

  getElement(): HTMLElement {
    return this.element
  }

  setEditor(editor: Editor): void {
    this.editor = editor
  }

  update(): void {
    if (!this.editor) return
    const editor = this.editor
    this.buttons.forEach((btn, name) => {
      let isActive = false
      if (name === 'color') {
        const attrs = editor.getAttributes('textStyle')
        isActive = !!attrs.color
      } else if (name === 'highlight') {
        isActive = editor.isActive('highlight')
      } else {
        isActive = editor.isActive(name)
      }
      if (isActive) {
        btn.style.background = 'var(--fsdx-menu-active-bg)'
        btn.style.color = 'var(--fsdx-menu-active-text)'
      } else if (!btn.dataset.hovering) {
        btn.style.background = 'transparent'
        btn.style.color = 'var(--fsdx-text)'
      }
    })
  }

  destroy(): void {
    this.colorPicker?.destroy()
    this.highlightPicker?.destroy()
    this.linkPanel?.destroy()
    this.buttons.clear()
    if (this.element.parentNode) {
      this.element.parentNode.removeChild(this.element)
    }
  }

  private resolveItems(config?: BubbleMenuConfig): BubbleButtonDef[] {
    if (config?.items && config.items.length > 0) {
      const nameSet = new Set(config.items)
      return ALL_BUBBLE_BUTTONS.filter((b) => nameSet.has(b.name))
    }
    return ALL_BUBBLE_BUTTONS
  }

  private getActiveState(name: string): boolean {
    if (!this.editor) return false
    if (name === 'color') {
      const attrs = this.editor.getAttributes('textStyle')
      return !!attrs.color
    }
    if (name === 'highlight') {
      return this.editor.isActive('highlight')
    }
    return this.editor.isActive(name)
  }

  private applyStyles(): void {
    Object.assign(this.element.style, {
      display: 'flex',
      alignItems: 'center',
      gap: '2px',
      padding: '4px 6px',
      background: 'var(--fsdx-bubble-bg, var(--fsdx-panel-bg))',
      border: '1px solid var(--fsdx-bubble-border, var(--fsdx-panel-border))',
      borderRadius: '8px',
      boxShadow: 'var(--fsdx-bubble-shadow, var(--fsdx-panel-shadow))',
      userSelect: 'none',
    })
  }

  private createButtons(): void {
    let toggleCount = 0
    this.items.forEach((def) => {
      const btn = document.createElement('button')
      btn.className = 'fsdx-bubble-menu-item'
      btn.title = t(def.title)
      btn.setAttribute('data-bubble-item', def.name)
      btn.innerHTML = def.icon
      Object.assign(btn.style, {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '28px',
        height: '28px',
        border: 'none',
        borderRadius: '4px',
        background: 'transparent',
        color: 'var(--fsdx-text)',
        cursor: 'pointer',
        padding: '0',
        flexShrink: '0',
        transition: 'background 0.15s, color 0.15s',
      })
      btn.addEventListener('mouseenter', () => {
        btn.dataset.hovering = '1'
        if (!this.isActive(btn)) {
          btn.style.background = 'var(--fsdx-toolbar-item-hover-bg)'
        }
      })
      btn.addEventListener('mouseleave', () => {
        delete btn.dataset.hovering
        if (!this.isActive(btn)) {
          btn.style.background = 'transparent'
          btn.style.color = 'var(--fsdx-text)'
        }
      })
      btn.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        this.handleButtonClick(def, btn)
      })
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault()
      })

      this.buttons.set(def.name, btn)
      this.element.appendChild(btn)

      if (TOGGLE_NAMES.has(def.name)) {
        toggleCount++
      }

      // 最后一个 toggle 按钮后添加分隔线
      if (toggleCount === 5 && TOGGLE_NAMES.has(def.name)) {
        const sep = document.createElement('span')
        Object.assign(sep.style, {
          display: 'inline-block',
          width: '1px',
          height: '18px',
          background: 'var(--fsdx-border-light)',
          margin: '0 2px',
          alignSelf: 'center',
        })
        this.element.appendChild(sep)
      }
    })
  }

  private isActive(btn: HTMLButtonElement): boolean {
    const name = btn.getAttribute('data-bubble-item') || ''
    return this.getActiveState(name)
  }

  private handleButtonClick(def: BubbleButtonDef, btn: HTMLButtonElement): void {
    if (!this.editor) return
    const editor = this.editor

    switch (def.name) {
      case 'bold':
        editor.chain().focus().toggleBold().run()
        break
      case 'italic':
        editor.chain().focus().toggleItalic().run()
        break
      case 'underline':
        editor.chain().focus().toggleUnderline().run()
        break
      case 'strike':
        editor.chain().focus().toggleStrike().run()
        break
      case 'code':
        editor.chain().focus().toggleCode().run()
        break
      case 'color':
        this.openColorPicker(btn)
        break
      case 'highlight':
        this.openHighlightPicker(btn)
        break
      case 'link':
        this.openLinkPanel(btn)
        break
    }
  }

  private openColorPicker(btn: HTMLButtonElement): void {
    if (!this.editor) return
    if (!this.colorPicker) {
      this.colorPicker = new ColorPicker()
      this.colorPicker.setOnSelect((color) => {
        if (color) {
          this.editor?.chain().focus().setColor(color).run()
        } else {
          this.editor?.chain().focus().unsetColor().run()
        }
      })
    }
    this.colorPicker.toggle(btn)
  }

  private openHighlightPicker(btn: HTMLButtonElement): void {
    if (!this.editor) return
    if (!this.highlightPicker) {
      this.highlightPicker = new ColorPicker(true)
      this.highlightPicker.setOnSelect((color) => {
        if (color) {
          this.editor?.chain().focus().setHighlight({ color }).run()
        } else {
          this.editor?.chain().focus().unsetHighlight().run()
        }
      })
    }
    this.highlightPicker.toggle(btn)
  }

  private openLinkPanel(btn: HTMLButtonElement): void {
    if (!this.editor) return
    const editor = this.editor
    const prevHref = editor.getAttributes('link').href || ''
    const { from, to } = editor.state.selection
    const selectedText = editor.state.doc.textBetween(from, to, ' ')

    if (!this.linkPanel) {
      this.linkPanel = new LinkPanel()
    }
    this.linkPanel.setOnSubmit((href, text) => {
      const attrs: { href: string; text?: string } = { href }
      if (text) {
        attrs.text = text
      }
      editor.chain().focus().extendMarkRange('link').setLink(attrs).run()
    })
    this.linkPanel.setOnRemove(() => {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
    })
    this.linkPanel.open(btn, prevHref, selectedText)
  }
}
