# Friday parent blog run

Publish the next **five** posts from the parent plan, live, with no questions asked. Five posts per run.

**Since 16 December 2026 this runs once a week, on Fridays at 06:00**, not every weekday (Harry: "make it so they all go out on a friday so its not every day"). Same five posts a week, all on one day.

This runs unattended every Friday at 06:00, from the Claude app scheduled
task "Catalyst Method parent blogs". **Never stop to ask anything.** If a decision is unclear,
take the conservative option, note it in the run summary, and carry on. If a post is
genuinely unsafe to publish, block it, publish nothing for that row, and move on to the next.

It is the sister of the Friday run (`.claude/commands/weekly-blogs.md`, `/weekly-blogs`). Same
house structure, same quality gate, same bible. It differs in four ways: it takes five rows, it
takes it from `CONTENT-PLAN-PARENTS.md`, the reader is a busy parent, and it holds a lock so the
Friday run waits for it instead of tripping over it.

To run it by hand, open a session in this folder and say: follow `content-pipeline/parent-blogs.md`.

Work through the phases in order. Do not skip a phase.

## The five-post loop

Phases 0 and 1 run once. Then **Phases 2 to 8 run once per post, five times**, one post at a time:
pick, write, image, gate, build, commit and push that post, then start the next. Phase 9 runs once
at the end and covers all five.

- **Five rows per run, no more.** A row that ends `blocked` or `skip` still counts as one of the
  five, so the run always ends. If the queue runs out first, stop there.
- **Every post gets the full treatment.** Fresh keyword research, the full bible rules, its own gate
  and its own build. Never batch-write, never copy structure or paragraphs between the five, and
  never let a later post repeat an earlier one's hook, examples or FAQ questions.
- **All five carry the same `publishedAt`, today's date.** That is expected. Several posts on one
  date is not a duplicate run, so never skip a row because a post already went out today.
- **Commit and push each post on its own** (Phase 8), so a problem with post four never holds back
  posts one to three.
- **Refresh the lock before each post:** `date -Iseconds > "C:/Users/harry/.claude/catalyst-parent-run.lock"`.
  The Friday weekly run waits while the lock is less than three hours old, so refreshing it keeps a
  long run from looking crashed.
- Run `git pull --ff-only` before each post's commit.

---

## Phase 0: Preconditions and the lock

The lock file is `C:/Users/harry/.claude/catalyst-parent-run.lock`, outside the repo so it is
never committed.

```bash
cd "C:/Users/harry/scratch/The Catalyst Method"
git status --porcelain
```

- If `lib/manual-posts.ts`, `CONTENT-PLAN-PARENTS.md`, `CONTENT-PLAN.md` or `public/blog/` have
  uncommitted changes to tracked files (`M`, `A`, `D` or `R` in `git status --porcelain`), stop
  and report. Someone, or another run, is mid-edit. Changes to unrelated files are fine.
- Untracked files (`??`) are not a reason to stop. Until the first run commits them,
  `CONTENT-PLAN-PARENTS.md`, `content-pipeline/` and `content-research/` are untracked, and that
  is expected. The first run commits all three with its post (Phase 8).
- Make sure you are on `main`, then `git pull --ff-only`. If the pull fails, stop and report.
- Write the lock: `date -Iseconds > "C:/Users/harry/.claude/catalyst-parent-run.lock"`.
- **Remove the lock at the end of the run whatever happens**, success, block or failure:
  `rm -f "C:/Users/harry/.claude/catalyst-parent-run.lock"`. The Friday run waits on it, and a
  lock left behind makes it wait for nothing.

## Phase 1: Read the rules

Read these in full before writing a single word. Not optional, not summarisable:

1. `CONTENT-BIBLE.md`, every section. It governs what the writing may say. Section 5's busy
   parents paragraph and Section 3's "What the stuck years actually looked like" and "What
   changed" lists are the heart of this run, along with their rules.
2. `CONTENT-PLAN-PARENTS.md`, the queue, its inherited rules and its Reddit rules.
3. `content-research/reddit-parenting-confidence/SUMMARY.md`, the research behind the plan.

## Phase 2: Pick the post

Take the first row with status `queued` in `CONTENT-PLAN-PARENTS.md`, in file order. Confirm the
slug does not already exist in `lib/manual-posts.ts`. If it does, mark the row
`skip: already published` and take the next one. Never reorder the queue or invent a topic.

If no rows are queued, publish nothing more, remove the lock, and say so loudly in the summary.

## Phase 3: Research

Silently, no research dumps.

- Search the primary keyword and read what ranks. Note the angles, the length to beat, and the
  questions left unanswered.
- Re-read the row's Reddit themes in the research summary. They tell you how parents actually
  describe the problem. Use that kind of plain wording for the problem in the hook, the H2s and
  the FAQ.
- Collect at least five real questions for the FAQ, including the awkward ones.

Research informs the writing. It never overrides the bible. Where a ranking page says
something that contradicts Harry, say so plainly and explain why he disagrees.

## Phase 4: Write the post

Follow `.claude/commands/weekly-blogs.md` Phase 4 element for element: the same house structure
(copy it from `self-doubt-before-you-grow` in `lib/manual-posts.ts`), the same hard requirements,
the same `ManualPost` entry appended before the closing `]`. These are the differences:

- `category: 'Parenting'`.
- **The reader is a busy parent**, mum or dad, stressed, overwhelmed, short on sleep and time,
  often snapping at the people they love and putting themselves last. Write for mums and dads.
  Never write the post as dads only (bible, Section 5).
- **The personal angle is the six stuck years**, the chaos period of two kids under school age,
  told only in the words the story bank allows: capacity, not failure (belief 24), the practice
  as the first thing to go, the symptoms list, meditation first then THE WORK, and the "What
  changed" list as where he is now, never promised to the reader. "I snapped at my wife and took
  it out on the kids" is the whole of that fact: no incident, no reaction from his wife or kids.
- **Never give parenting advice.** Harry is not a parenting expert and the site does not teach
  discipline for children, sleep training, feeding or child development. The post is about the
  parent's own state: their stress, their confidence, their self-belief, their twenty minutes.
  Where a reader needs help with a child's health, behaviour or development, point them to a GP,
  health visitor or school, alongside this.
- **Postnatal depression, anxiety and rage.** If the topic touches them, say plainly that they are
  common, they are not a character flaw, and that a GP, midwife or health visitor is the first
  call, alongside this, never instead of it. Never diagnose, never imply the method treats them.
  Add NHS 111 and Samaritans (116 123) for anyone struggling to cope or feeling unsafe.
- **The five-minute rule is body copy only**, with "the bar is twenty minutes every day" around
  it (belief 21, "How to say it"). Never in a title, H2, TL;DR lead or CTA.
- **The Skool CTA**, around 40 percent through, speaks to parents: the free Skool group where
  other parents are doing The Catalyst Method 30 Day Challenge, twenty minutes a day. Button
  "Start Your Free 30 Day Challenge", to `https://www.skool.com/the-catalyst-method-6847`, new
  tab. One closing line before the bio box may repeat the invitation in a sentence. No other
  call to action button. A plain text link to `/contact` ("or just send me a message") is fine,
  never a button; the post template already adds one under every post. Never mention the paid
  1-1 session, The Catalyst 12 or the Unlock Call.
- **Internal links**: the must-links named in the row, at least two other related posts, and
  any already published parent post that fits. At least five in total counting the Skool CTA.
- **Reddit rules** (from the plan): no quotes from Reddit, no usernames, no links to threads, no
  numbers drawn from the scrape. Paraphrase the theme in your own words ("a lot of parents say
  they feel touched out by bedtime"), and never present it as a statistic.

## Phase 5: The image

```bash
node scripts/make-blog-image.mjs --slug=<slug> --title="<title>" --category="Parenting"
```

## Phase 6: The quality gate

```bash
npm run check:posts -- <slug>
```

Every check must pass. On failure, fix and run again, two attempts. If it still fails, remove
the entry from `lib/manual-posts.ts`, delete its image, set the row to `blocked: <the failing
check>`, commit only `CONTENT-PLAN-PARENTS.md`, push, and report. Never weaken
`scripts/check-posts.mjs` to get a post through.

Then read the post back against Section 10 of the bible yourself, line by line, and against the
Phase 4 differences above.

## Phase 7: Build

```bash
npm run build
```

Never publish a red build. Fix it, or block the post as in Phase 6.

## Phase 8: Update the plan and publish

Change the row to `published YYYY-MM-DD`. Count the remaining `queued` rows.

If `content-pipeline/` or `content-research/reddit-parenting-confidence/` are still untracked,
add them in this same commit, so the plan, the pipeline and the research live in git together.

```bash
git add lib/manual-posts.ts CONTENT-PLAN-PARENTS.md public/blog/<slug>.jpg
git commit -m "$(cat <<'MSG'
Publish <slug> (parent plan)

Written from the CONTENT-PLAN-PARENTS.md queue, checked against the
Section 10 pre-publish checklist and the automated quality gate.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
MSG
)"
git push origin main
```

Commit only those files. Other files in the tree may be someone else's work in progress.

If the push is refused with a 403, the active `gh` account is the wrong one. Push once with the
stored `harrythecatalystltd-glitch` token for that command only, as earlier runs did (see
`content-runs.log`), and never change the global active account.

Pushing to `main` deploys to Vercel. Live at `https://www.thecatalystmethod.co.uk/blog/<slug>`.

## Phase 9: Summary

Remove the lock. Append one dated entry to `content-runs.log` covering all five posts, commit and push it:

```
YYYY-MM-DD  Parent blog run (five posts)
  <slug>  <words> words, grade <g>, <links> links  commit <sha>
    <title>
  (one block like this per post, five in all)
  Gate: pass/fail. Build: green/red.
  Section 10: one line per checklist group, plus the parent rules.
  Skipped or blocked: ...
  Parent rows queued: <n>
```

If fewer than ten rows are queued, say so prominently: about two weeks of posts are left, and
the plan needs topping up from fresh Reddit research (the method is in
`CONTENT-PLAN-PARENTS.md`). Keep the summary short enough to read on a phone.
