// 自定义视频节点扩展，支持 iframe 嵌入视频
import { Node, mergeAttributes } from '@tiptap/core'

export interface VideoOptions {
  HTMLAttributes: Record<string, any>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    video: {
      /** 插入视频 */
      setVideo: (options: { src: string; width?: number; height?: number }) => ReturnType
    }
  }
}

const Video = Node.create<VideoOptions>({
  name: 'video',

  group: 'block',

  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
    }
  },

  addAttributes() {
    return {
      src: {
        default: null,
      },
      width: {
        default: 560,
      },
      height: {
        default: 315,
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'iframe[src]',
      },
      {
        tag: 'div[data-video]',
        getAttrs: (el) => {
          const element = el as HTMLElement
          return {
            src: element.getAttribute('data-video-src'),
            width: element.getAttribute('data-video-width')
              ? parseInt(element.getAttribute('data-video-width')!, 10)
              : 560,
            height: element.getAttribute('data-video-height')
              ? parseInt(element.getAttribute('data-video-height')!, 10)
              : 315,
          }
        },
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      {
        'data-video': '',
        'data-video-src': HTMLAttributes.src,
        'data-video-width': HTMLAttributes.width,
        'data-video-height': HTMLAttributes.height,
        style: `position: relative; padding-bottom: ${((HTMLAttributes.height as number) / (HTMLAttributes.width as number)) * 100}%; height: 0; overflow: hidden; max-width: 100%;`,
      },
      [
        'iframe',
        mergeAttributes(this.options.HTMLAttributes, {
          src: HTMLAttributes.src,
          width: HTMLAttributes.width,
          height: HTMLAttributes.height,
          frameborder: '0',
          allowfullscreen: 'true',
          style: 'position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: 0;',
        }),
      ],
    ]
  },

  addCommands() {
    return {
      setVideo:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
    }
  },
})

export default Video
