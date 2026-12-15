import { strToU8, zipSync } from 'fflate'
import { catalog, loadFiles } from '../../../lib/catalog.mjs'

export function getStaticPaths() {
  return [...catalog().channels.keys()].map((slug) => ({ params: { slug } }))
}

export function GET({ params: { slug } }) {
  const books = catalog().channels.get(slug)
  const files = {}
  const readme = [
    '# ' + books[0].creator_name + ' skill pack',
    '',
    books[0].attribution,
    '',
    'Choose a folder below. Open PLAYBOOK.md to paste the instructions into a chat, or copy the folder containing SKILL.md into your agent’s skills directory.',
    '',
    '## Contents',
    '',
  ]
  for (const book of books) {
    const { skill_md, playbook_md } = loadFiles(book.slug)
    const dir = book.slug + '/'
    files[dir + 'SKILL.md'] = strToU8(skill_md)
    files[dir + 'PLAYBOOK.md'] = strToU8(playbook_md)
    readme.push(
      '- ' + book.title + ' — [SKILL.md](' + dir + 'SKILL.md) · [PLAYBOOK.md](' + dir + 'PLAYBOOK.md)',
    )
  }
  files['README.md'] = strToU8(readme.join('\n') + '\n')
  // ZIP timestamps are local. Keep identical packs byte-stable between builds.
  const zip = zipSync(files, { level: 6, mtime: new Date(1980, 0, 1) })
  return new Response(zip, { headers: { 'Content-Type': 'application/zip' } })
}
