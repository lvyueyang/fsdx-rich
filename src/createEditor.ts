// 工厂函数，创建完整的富文本编辑器实例
import { EditorCore } from './editor/EditorCore'
import { Toolbar } from './toolbar/Toolbar'
import { setLocale } from './i18n'
import type { EditorConfig, EditorInstance } from './types'

// 动态导入 CSS
import './theme/theme.css'
import './theme/theme-dark.css'
import './theme/editor.css'

export function createEditor(config: EditorConfig): EditorInstance {
  const container = resolveContainer(config.container)

  // 设置初始主题
  const theme = config.theme || 'light'
  container.setAttribute('data-theme', theme)
  container.classList.add('fsdx-rich-editor')

  // 设置初始语言
  setLocale(config.locale || 'zh-CN')

  // 创建编辑器内容区
  const editorContent = document.createElement('div')
  editorContent.className = 'fsdx-editor-content'
  container.appendChild(editorContent)

  // 创建编辑器核心
  const core = new EditorCore({
    ...config,
    container: editorContent,
  })

  // 创建工具栏
  const toolbar = new Toolbar(config.toolbar)
  if (config.uploadImage) {
    toolbar.setUploadImage(config.uploadImage)
  }
  if (config.uploadVideo) {
    toolbar.setUploadVideo(config.uploadVideo)
  }
  toolbar.attach(core.getEditor(), container)

  // 应用只读模式
  if (config.readonly) {
    core.setReadonly(true)
  }

  return {
    getHTML: () => core.getHTML(),
    getJSON: () => core.getJSON(),
    setHTML: (html: string) => core.setHTML(html),
    setJSON: (json: object) => core.setJSON(json),
    setLocale: (locale: string) => setLocale(locale),
    setTheme: (newTheme: string) => {
      container.setAttribute('data-theme', newTheme)
    },
    setReadonly: (readonly: boolean) => core.setReadonly(readonly),
    destroy: () => {
      toolbar.destroy()
      core.destroy()
      container.innerHTML = ''
    },
    getEditor: () => core.getEditor(),
  }
}

/** 解析容器参数 */
function resolveContainer(container: string | HTMLElement): HTMLElement {
  if (typeof container === 'string') {
    const el = document.querySelector(container)
    if (!el) {
      throw new Error(`容器不存在: ${container}`)
    }
    return el as HTMLElement
  }
  return container
}
