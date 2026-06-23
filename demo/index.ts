// 演示页面入口，创建编辑器实例并绑定控制按钮
import { createEditor } from '../src/index'
import type { EditorInstance } from '../src/types'

let editor: EditorInstance
let currentTheme: 'light' | 'dark' = 'light'
let currentLocale: 'zh-CN' | 'en-US' = 'zh-CN'
let isReadonly = false

// 预设演示内容
const demoContent = `<h2>欢迎使用 FSdx Rich Editor</h2>
<p>这是一个基于 <strong>Tiptap</strong> 构建的富文本编辑器，支持以下功能：</p>
<ul>
  <li><strong>文本格式</strong>：加粗、斜体、下划线、删除线、行内代码、上标、下标</li>
  <li><strong>段落格式</strong>：多级标题、对齐、缩进、行高</li>
  <li><strong>文字样式</strong>：字体、字号、文字颜色、背景色</li>
  <li><strong>插入元素</strong>：链接、图片、视频、表格、引用、代码块、分割线、表情</li>
  <li><strong>其他</strong>：任务列表、撤销/重做、清除格式</li>
</ul>
<blockquote>支持 Light / Dark 主题切换，中文 / English 国际化</blockquote>`

editor = createEditor({
  container: '#editor',
  content: demoContent,
  placeholder: '请输入内容...',
  theme: currentTheme,
  locale: currentLocale,
  onChange: (html) => {
    console.log('内容变更:', html.substring(0, 100) + '...')
  },
})

// 主题切换
const btnTheme = document.getElementById('btn-theme')!
btnTheme.addEventListener('click', () => {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light'
  editor.setTheme(currentTheme)
  btnTheme.textContent = currentTheme === 'light' ? '🌓 主题' : '☀️ 主题'
  document.body.style.background = currentTheme === 'dark' ? '#0f0f1a' : '#f5f7fa'
  document.body.style.color = currentTheme === 'dark' ? '#e8e8f0' : '#1f2329'
})

// 语言切换
const btnLocale = document.getElementById('btn-locale')!
btnLocale.addEventListener('click', () => {
  currentLocale = currentLocale === 'zh-CN' ? 'en-US' : 'zh-CN'
  editor.setLocale(currentLocale)
  btnLocale.textContent = currentLocale === 'zh-CN' ? '🌐 语言' : '🌐 EN'
})

// 只读切换
const btnReadonly = document.getElementById('btn-readonly')!
btnReadonly.addEventListener('click', () => {
  isReadonly = !isReadonly
  editor.setReadonly(isReadonly)
  btnReadonly.classList.toggle('active', isReadonly)
})

// 获取 HTML
const btnGetHtml = document.getElementById('btn-get-html')!
const output = document.getElementById('output')!
const outputContent = document.getElementById('output-content')!
btnGetHtml.addEventListener('click', () => {
  const html = editor.getHTML()
  output.style.display = 'block'
  outputContent.textContent = html
})

// 获取 JSON
const btnGetJson = document.getElementById('btn-get-json')!
btnGetJson.addEventListener('click', () => {
  const json = editor.getJSON()
  output.style.display = 'block'
  outputContent.textContent = JSON.stringify(json, null, 2)
})

// 设置预设内容
const btnSetContent = document.getElementById('btn-set-content')!
btnSetContent.addEventListener('click', () => {
  editor.setHTML(demoContent)
})
