import { catalog, loadFiles } from './catalog.mjs'
import { convert } from 'html-to-text'
import { marked } from 'marked'
import sanitize from 'sanitize-html'

export function render(md) {
  return sanitize(marked.parse(md), {
    allowedSchemes: ['http', 'https'],
    allowProtocolRelative: false,
    allowedAttributes: { a: ['href', 'title'] },
  })
}
export function resources(book) {
  const files = loadFiles(book.slug)
  const txt =
    'Paste this into ChatGPT and answer the questions to begin.\n\n' +
    convert(render(files.playbook_md), {
      wordwrap: false,
      selectors: [{ selector: 'a', options: { linkBrackets: false } }],
    }) +
    '\n'
  return {
    ['api/playbooks/' + book.slug + '.json']: JSON.stringify({ ...book, ...files }),
    ['p/' + book.slug + '/PLAYBOOK.md']: files.playbook_md,
    ['p/' + book.slug + '/SKILL.md']: files.skill_md,
    ['p/' + book.slug + '/' + book.slug + '.txt']: txt,
  }
}
export function indexJSON() {
  return JSON.stringify(
    catalog().ranked.map(
      ({
        slug,
        title,
        outcome,
        creator_name,
        creator_slug,
        category,
        tags,
        difficulty,
        time_to_run,
        quality_score,
        updated_at,
      }) => ({
        slug,
        title,
        outcome,
        creator_name,
        creator_slug,
        category,
        tags,
        difficulty,
        time_to_run,
        quality_score,
        updated_at,
      }),
    ),
  )
}
export function preview(md) {
  const lines = md.split(/\r?\n/)
  const start = lines.findIndex((s) => /^##\s+.*(step|action|execution|workflow|procedure)/i.test(s))
  const body = []
  for (const line of lines.slice(start + 1)) {
    if (start >= 0 && /^##\s/.test(line)) break
    body.push(line)
  }
  const headings = body.filter((l) => /^###\s/.test(l))
  const steps = headings.length ? headings : body.filter((l) => /^\s*\d+[.)]\s/.test(l))
  return steps.map((s) =>
    s
      .replace(/^###\s+|\*\*/g, '')
      .replace(/^(step\s*)?\d+\s*[.):–-]\s*/i, '')
      .replace(/\s*\[Source \d+, [\d:]+\]/gi, '')
      .trim(),
  )
}
