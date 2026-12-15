// Turns raw.json (the Apify Reddit scrape) into digest.md: every post title by subreddit,
// most upvoted first, with a short body excerpt and the top comment excerpts.
// Usage: node content-research/reddit-parenting-confidence/digest.mjs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DIR = path.dirname(fileURLToPath(import.meta.url))
const items = JSON.parse(fs.readFileSync(path.join(DIR, 'raw.json'), 'utf8'))

const posts = items.filter((i) => i.type === 'post')
const comments = items.filter((i) => i.type === 'comment')
const byPost = new Map()
for (const c of comments) {
  const k = c.postId
  if (!byPost.has(k)) byPost.set(k, [])
  byPost.get(k).push(c)
}

const clip = (s, n) => (s || '').replace(/\s+/g, ' ').trim().slice(0, n)
const bySub = new Map()
for (const p of posts) {
  const s = p.subreddit || 'unknown'
  if (!bySub.has(s)) bySub.set(s, [])
  bySub.get(s).push(p)
}

let out = '# Reddit scrape digest\n\n'
out += `Generated from raw.json. ${posts.length} posts, ${comments.length} comments.\n`
out += 'Usernames are left out on purpose. Excerpts are for research only and must never be quoted in a post.\n\n'
for (const [sub, list] of [...bySub.entries()].sort((a, b) => b[1].length - a[1].length)) {
  out += `## r/${sub} (${list.length} posts)\n\n`
  for (const p of list.sort((a, b) => (b.score || 0) - (a.score || 0))) {
    out += `- **${clip(p.title, 200)}** (${p.score} upvotes, ${p.numComments} comments)\n`
    if (p.selfText) out += `  - ${clip(p.selfText, 280)}\n`
    const cs = (byPost.get(p.id) || byPost.get(p.postId) || []).sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 3)
    for (const c of cs) out += `  - > ${clip(c.body, 200)}\n`
  }
  out += '\n'
}
fs.writeFileSync(path.join(DIR, 'digest.md'), out)
console.log('posts', posts.length, 'comments', comments.length, 'subs', bySub.size)
