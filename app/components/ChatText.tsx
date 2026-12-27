import type { ReactNode } from 'react'

/**
 * Renders an assistant reply. Models answer in light Markdown whatever they are
 * told, so the few marks they actually use are drawn properly: bold, lists,
 * links, bare URLs and email addresses. Everything else stays plain text.
 */

type Block =
  | { type: 'paragraph'; lines: string[]; heading?: boolean }
  | { type: 'bullets' | 'numbers'; items: string[] }

const INLINE_SOURCE = [
  String.raw`\*\*(.+?)\*\*`, // 1: bold
  String.raw`\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)`, // 2, 3: [label](url)
  String.raw`(https?:\/\/[^\s<>()]*[^\s<>().,;:!?'"])`, // 4: bare URL
  String.raw`([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})`, // 5: email address
  '`([^`]+)`', // 6: inline code
].join('|')

function prettyUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const pattern = new RegExp(INLINE_SOURCE, 'g')
  const nodes: ReactNode[] = []
  let last = 0
  let count = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const key = `${keyPrefix}-${count++}`
    const [whole, bold, label, href, bareUrl, email, code] = match

    if (bold !== undefined) {
      nodes.push(
        <strong key={key} className="font-semibold">
          {renderInline(bold, key)}
        </strong>
      )
    } else if (href !== undefined) {
      nodes.push(
        <a key={key} href={href} target="_blank" rel="noopener noreferrer" className="link">
          {label}
        </a>
      )
    } else if (bareUrl !== undefined) {
      nodes.push(
        <a key={key} href={bareUrl} target="_blank" rel="noopener noreferrer" className="link">
          {prettyUrl(bareUrl)}
        </a>
      )
    } else if (email !== undefined) {
      nodes.push(
        <a key={key} href={`mailto:${email}`} className="link">
          {email}
        </a>
      )
    } else if (code !== undefined) {
      nodes.push(
        <code key={key} className="font-mono text-[0.92em]">
          {code}
        </code>
      )
    }
    last = match.index + whole.length
  }

  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

function parseBlocks(text: string): Block[] {
  const blocks: Block[] = []
  let open: Block | null = null

  const close = () => {
    open = null
  }

  for (const raw of text.replace(/\r\n/g, '\n').split('\n')) {
    const line = raw.trim()
    if (!line) {
      close()
      continue
    }

    const bullet = line.match(/^[-*•]\s+(.*)$/)
    const numbered = line.match(/^\d+[.)]\s+(.*)$/)
    const heading = line.match(/^#{1,6}\s+(.*)$/)

    if (bullet || numbered) {
      const type = bullet ? 'bullets' : 'numbers'
      const item = (bullet ?? numbered)![1]
      if (open && open.type === type) {
        open.items.push(item)
      } else {
        open = { type, items: [item] }
        blocks.push(open)
      }
    } else if (heading) {
      blocks.push({ type: 'paragraph', lines: [heading[1]], heading: true })
      close()
    } else if (open && open.type === 'paragraph') {
      open.lines.push(line)
    } else {
      open = { type: 'paragraph', lines: [line] }
      blocks.push(open)
    }
  }

  return blocks
}

export default function ChatText({ text }: { text: string }) {
  const blocks = parseBlocks(text)

  return (
    <div className="flex flex-col gap-2.5 text-[15px] leading-relaxed [overflow-wrap:anywhere]">
      {blocks.map((block, index) => {
        const key = `block-${index}`

        if (block.type === 'paragraph') {
          return (
            <p key={key} className={block.heading ? 'font-semibold' : undefined}>
              {block.lines.map((line, lineIndex) => (
                <span key={`${key}-${lineIndex}`}>
                  {lineIndex > 0 && <br />}
                  {renderInline(line, `${key}-${lineIndex}`)}
                </span>
              ))}
            </p>
          )
        }

        const List = block.type === 'bullets' ? 'ul' : 'ol'
        return (
          <List
            key={key}
            className={`flex flex-col gap-1.5 pl-5 marker:text-muted ${
              block.type === 'bullets' ? 'list-disc' : 'list-decimal'
            }`}
          >
            {block.items.map((item, itemIndex) => (
              <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
            ))}
          </List>
        )
      })}
    </div>
  )
}
