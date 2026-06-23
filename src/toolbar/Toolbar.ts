// 工具栏容器，管理菜单项的渲染和更新
import type { Editor } from '@tiptap/core'
import type { BaseMenuItem } from './menu-items/BaseMenuItem'
import type { ToolbarConfig } from '../types'
import { defaultMenuItems, allMenuItemNames, ImageMenu, VideoMenu } from './menu-items'

/** 预计算 name → factory 映射，避免重复创建实例查找 */
const factoryMap = new Map<string, () => BaseMenuItem>()
for (const factory of defaultMenuItems) {
  const instance = factory()
  factoryMap.set(instance.name, factory)
  instance.destroy()
}

export class Toolbar {
  private container: HTMLDivElement
  private menuItems: BaseMenuItem[] = []
  private editor: Editor | null = null
  private uploadImage: ((file: File) => Promise<string>) | null = null
  private uploadVideo: ((file: File) => Promise<string>) | null = null

  constructor(config: ToolbarConfig = {}) {
    this.container = document.createElement('div')
    this.container.className = 'fsdx-toolbar'
    this.applyToolbarStyles()

    let itemNames = allMenuItemNames
    if (config.items && config.items.length > 0) {
      itemNames = config.items
    }
    if (config.exclude && config.exclude.length > 0) {
      itemNames = itemNames.filter((n) => !config.exclude!.includes(n))
    }

    this.menuItems = []
    for (const name of itemNames) {
      const factory = factoryMap.get(name)
      if (factory) {
        this.menuItems.push(factory())
      } else {
        console.warn(`[fsdx-rich] 未知的工具栏菜单项: "${name}"，已跳过`)
      }
    }
  }

  setUploadImage(callback: (file: File) => Promise<string>): void {
    this.uploadImage = callback
    const imageMenu = this.menuItems.find((m) => m instanceof ImageMenu) as ImageMenu | undefined
    if (imageMenu) {
      imageMenu.setUploadCallback(callback)
    }
  }

  setUploadVideo(callback: (file: File) => Promise<string>): void {
    this.uploadVideo = callback
    const videoMenu = this.menuItems.find((m) => m instanceof VideoMenu) as VideoMenu | undefined
    if (videoMenu) {
      videoMenu.setUploadCallback(callback)
    }
  }

  attach(editor: Editor, parent: HTMLElement): void {
    this.editor = editor
    this.menuItems.forEach((item) => {
      item.setEditor(editor)
      item.render(this.container)
    })

    const children = this.container.children
    const separatorNames = new Set([
      'heading', 'color', 'textAlign', 'link', 'blockquote', 'undoRedo',
    ])

    let i = 0
    while (i < children.length) {
      const btn = children[i] as HTMLElement
      const name = btn.getAttribute('data-toolbar-item') || ''
      if (separatorNames.has(name) && i > 0) {
        const sep = document.createElement('span')
        Object.assign(sep.style, {
          display: 'inline-block',
          width: '1px',
          height: '20px',
          background: 'var(--fsdx-border-light)',
          margin: '0 4px',
          alignSelf: 'center',
        })
        this.container.insertBefore(sep, btn)
        i++
      }
      i++
    }

    parent.insertBefore(this.container, parent.firstChild)

    editor.on('selectionUpdate', () => this.updateAll())
    editor.on('transaction', () => this.updateAll())
    this.updateAll()
  }

  getContainer(): HTMLElement {
    return this.container
  }

  private updateAll(): void {
    if (!this.editor) return
    this.menuItems.forEach((item) => item.update(this.editor!))
  }

  private applyToolbarStyles(): void {
    Object.assign(this.container.style, {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--fsdx-toolbar-gap)',
      padding: 'var(--fsdx-toolbar-padding)',
      background: 'var(--fsdx-toolbar-bg)',
      borderBottom: '1px solid var(--fsdx-toolbar-border)',
      flexWrap: 'wrap',
      userSelect: 'none',
    })
  }

  destroy(): void {
    this.menuItems.forEach((item) => item.destroy())
    this.menuItems = []
    if (this.container.parentNode) {
      this.container.parentNode.removeChild(this.container)
    }
  }
}
