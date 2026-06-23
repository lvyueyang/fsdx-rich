// 扩展预设配置，统一管理所有 Tiptap 扩展
import { StarterKit } from '@tiptap/starter-kit'
import { TextStyleKit } from '@tiptap/extension-text-style/text-style-kit'
import { Highlight } from '@tiptap/extension-highlight'
import { TextAlign } from '@tiptap/extension-text-align'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { Image } from '@tiptap/extension-image'
import { TaskList } from '@tiptap/extension-task-list'
import { TaskItem } from '@tiptap/extension-task-item'
import { Subscript } from '@tiptap/extension-subscript'
import { Superscript } from '@tiptap/extension-superscript'
import { Placeholder } from '@tiptap/extension-placeholder'
import { BubbleMenu } from '@tiptap/extension-bubble-menu'
import Indent from '../extensions/Indent'
import Video from '../extensions/Video'
import type { Extensions } from '@tiptap/core'

export interface ExtensionConfig {
  placeholder?: string
  bubbleMenuElement?: HTMLElement | null
}

/** 获取所有扩展，按需配置 */
export function getExtensions(config: ExtensionConfig = {}): Extensions {
  const extensions: Extensions = [
    StarterKit.configure({
      // 禁用 heading 的默认级别，后续按需配置
      heading: {
        levels: [1, 2, 3, 4, 5, 6],
      },
    }),
    TextStyleKit.configure({
      fontSize: { types: ['textStyle'] },
      lineHeight: { types: ['textStyle'] },
      color: { types: ['textStyle'] },
      fontFamily: { types: ['textStyle'] },
      backgroundColor: { types: ['textStyle'] },
    }),
    Highlight.configure({
      multicolor: true,
    }),
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Table.configure({
      resizable: true,
    }),
    TableRow,
    TableCell,
    TableHeader,
    Image.configure({
      allowBase64: true,
      inline: false,
    }),
    TaskList,
    TaskItem.configure({
      nested: true,
    }),
    Subscript,
    Superscript,
    Placeholder.configure({
      placeholder: config.placeholder || '请输入内容...',
    }),
    Indent.configure({
      types: ['paragraph', 'heading'],
    }),
    Video,
  ]

  if (config.bubbleMenuElement) {
    extensions.push(
      BubbleMenu.configure({
        element: config.bubbleMenuElement,
        shouldShow: ({ editor, state }) => {
          if (!editor.isEditable) return false
          const { from, to } = state.selection
          if (from === to) return false
          return true
        },
      }),
    )
  }

  return extensions
}
