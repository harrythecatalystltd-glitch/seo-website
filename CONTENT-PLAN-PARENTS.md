# Content Plan: Busy Parents

The publishing queue for the **Friday parent blog run**. Every Friday at 06:00, the Claude app
scheduled task "Catalyst Method parent blogs" publishes **five** new posts from this file, one
after another, by following `content-pipeline/parent-blogs.md`. That is five posts a week, all on
Fridays. (It ran one post every weekday until 16 December 2026, when Harry asked for everything
to go out on a Friday.)

The Friday run (`CONTENT-PLAN.md`, `/weekly-blogs`) is separate and unchanged. It never takes
rows from this file, and this run never takes rows from that one.

**Why this plan exists** (Harry, 11 December 2026): the Skool group is for busy parents (bible,
Section 5). These posts reach high-intent parents who are searching, right now, because they are
stressed, overwhelmed, snapping or have lost their confidence, and they point them to the free
group. Every topic comes from real Reddit research, saved in
`content-research/reddit-parenting-confidence/` (read `SUMMARY.md`).

**This file is the plan of record.** Reorder it, rewrite a title, or drop a row whenever you like.
The run reads it, never invents its own topics, and never skips ahead.

Read alongside `CONTENT-BIBLE.md`, which governs what the writing may say. This file only governs
what gets written and in what order.

---

## How the queue works

1. Each Friday run takes the **first five** rows with status `queued`, in file order, one at a time. The week
   headings are only grouping.
2. It researches, writes, illustrates, gates and publishes each post in turn.
3. It changes the row to `published YYYY-MM-DD` and commits this file with the post.
4. If the post fails the quality gate twice, the row becomes `blocked: reason` and nothing is
   published for that row. The run moves on, and the blocked row counts as one of the five.

Statuses: `queued`, `published YYYY-MM-DD`, `blocked: reason`, `skip: reason`.

When fewer than ten `queued` rows remain (two weeks of posts), the run says so in its summary.
Top it up as described at the bottom.

---

## Rules every queued post inherits

- **Read the bible first, every time.** Section 3's "What the stuck years actually looked like"
  and "What changed" lists, with their rules, are the personal angle for this whole plan.
- **Mums and dads.** Harry's story is a dad's, and most parents searching are mums. Write for
  both. A post can lean to one (mum rage, failing as a dad) but the group is never written as
  dads only.
- **The parent's own state, never parenting advice.** No discipline for children, sleep
  training, feeding or development tips. Child health or behaviour goes to a GP, health visitor
  or school, alongside this.
- **Clinical care.** Postnatal depression, anxiety or rage, PTSD after birth, panic: say they are
  common and not a character flaw, and point to a GP, midwife or health visitor, alongside this.
  NHS 111 and Samaritans (116 123) for anyone struggling to cope or feeling unsafe. Never diagnose.
- **Never duplicate a live post.** The full list is in Section 9 of the bible and in
  `lib/manual-posts.ts`. If a row has drifted close to something already live, rewrite the angle.
- **Every post links to the hub**, `/blog/overwhelmed-as-a-parent`, once it is live, plus the
  must-links in its row, plus at least one other related post. Minimum five internal links
  counting the Skool CTA. Only link to slugs that exist in `lib/manual-posts.ts` on the day. A
  must-link that is not live yet is swapped for the closest live post.
- **Nothing is sold.** The free Skool group is the only CTA button. A plain text link to
  `/contact` is fine for a parent who would rather just send a message (since 11 December 2026),
  never a button. No email sign-up, no 1-1 session, no Catalyst 12, no Unlock Call.
- **The Skool hook column** says which part of the group's 30 Day Challenge answers the post's
  problem. Use it to make the CTA specific, never pushy: "If you want somewhere to start, Day 21
  of the challenge is exactly this". The day shape is in bible Section 9, "The Skool version".
- **The five-minute rule never leads.** Twenty minutes every day is the bar. Five minutes is only
  for a genuinely hard day, in body copy, with that context (belief 21).

### Reddit rules

1. Never quote Reddit. No sentences lifted from a post or comment, no usernames, no thread links.
2. Never turn the scrape into a number. "A lot of parents say" is fine. A percentage is invented.
3. Never present a Reddit story as Harry's. The story bank is the only source of personal detail.
4. The "Reddit themes" column is how real parents phrase the problem. Use that plain language for
   the problem in the hook, H2s and FAQ, in Harry's voice.

---

## The cluster

| Cluster | Hub page | What it covers |
| --- | --- | --- |
| Busy parents | `/blog/overwhelmed-as-a-parent` (row 1, published first) | Stress, overwhelm, snapping, guilt, identity, confidence and time, for mums and dads |

Category for every post: `Parenting`.

---

## Week 1

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| published 2026-12-15 | Overwhelmed as a Parent? What Actually Helped Me After Six Stuck Years | `overwhelmed-as-a-parent` | feeling overwhelmed as a parent (help-seeking) | survival mode, "completely warped" with toddlers, crying in the car, "does it get easier" | **The hub.** Story-led: the chaos period of two kids under school age, the symptoms list, capacity not failure (belief 24), meditation first then THE WORK, "What changed" as where he is now, never promised. Links: `feeling-stuck-in-life`, `burnout-and-self-belief`, `the-20-minute-rule-for-self-belief`, `how-to-let-go-of-negative-thoughts`. | The whole challenge, built for busy parents. Day 1: a goal you can feel and fully control. |
| published 2026-12-16 | How to Stop Yelling at Your Kids When You Have Tried Everything | `how-to-stop-yelling-at-your-kids` | how to stop yelling at my kids (how-to) | "I keep yelling and don't like who I'm becoming", losing it by 10am, guilt at bedtime, raised by shouting parents | The yell is the end of a chain that started hours earlier. Catch it earlier, let it go in the body, then the plain facts. Promises to "do better tomorrow" are discipline and crack. No child behaviour tips. Links: hub, `what-to-do-with-anger-you-cannot-act-on`, `where-you-feel-feelings-in-your-body`, `why-discipline-is-a-negative-mindset`. | Day 1's example goal is not snapping at the kids at bedtime. Day 21 teaches catching the snap. |
| published 2026-12-18 | Mum Rage: Why It Happens and What to Do in the Moment | `mum-rage` | mum rage (meaning and help) | "rage simmering at the surface", "my daughter doesn't deserve such an angry mother", meltdown over spilled coffee | Rage as stacked, unreleased feelings meeting zero capacity (beliefs 3, 23, 24). Written for mums; Harry's own snapping offered as the dad's version, not as the same experience. Postnatal rage paragraph with GP or health visitor. Links: hub, `what-to-do-with-anger-you-cannot-act-on`, `why-you-feel-worse-after-letting-go`, `where-you-feel-feelings-in-your-body`. | Day 21, letting go taught as catching the snap. |
| published 2026-12-18 | Parental Burnout: The Quiet Signs Nobody Warns You About | `parental-burnout` | parental burnout symptoms (diagnostic intent, answer without diagnosing) | "is this burnout?", "burnout with no end in sight", "a marriage that slowly became survival mode", failing two jobs | The quiet form, like his twelve-year slow fade at work. Capacity, not failure. GP line if severe (bible, Section 7). Not a checklist to self-diagnose. Links: hub, `burnout-and-self-belief`, `why-you-feel-guilty-resting`, `when-20-minutes-feels-like-too-much`. | Day 2, pick a twenty minute activity that means something to you, then just do it daily. |
| published 2026-12-18 | Stressed at Christmas With Kids? Let the Perfect Day Go | `christmas-stress-as-a-parent` | stressed at Christmas with kids (seasonal) | crying on yet another holiday, not included in stockings, elves rows, "best parental Christmas I've ever had" | **Seasonal.** If this row is reached after 23 December, set it to `skip: seasonal, requeue next November` and take the next row. Letting go of the result (THE WORK) applied to the day itself; life is experiences, not things (belief 27); the park with no phone. Links: hub, `letting-go-is-not-giving-up`, `stop-comparing-yourself-on-social-media`. | Day 1, a goal entirely in your control, not "a perfect Christmas". |

## Week 2

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| published 2026-12-18 | I Lost Myself After Having Kids. How I Started Coming Back | `lost-myself-after-having-kids` | lost myself after having a baby | "losing myself", "lost my personality postpartum", "miss my old life", "moms who don't define themselves by motherhood" | Belief 11: you do not need to find anything, it is stopped being blocked. Distinct from `losing-your-sense-of-self` (before kids), which it links. The practice was the first thing to go. Links: hub, `losing-your-sense-of-self`, `you-are-enough`, `how-to-find-your-why`. | Day 2, pick your twenty: something that is yours, not the kids'. |
| published 2026-12-18 | Mum Guilt: How to Stop Feeling Guilty About Everything | `mum-guilt` | how to stop mum guilt | "mom guilt", "the guilt showed up over something this small", "you'll miss this" posts as guilt trips | Guilt as a feeling, not a verdict. Essence and appearance: what happened vs the story about what kind of mum you are. Dads get it too. Links: hub, `why-you-feel-guilty-resting`, `why-not-good-enough-is-a-false-reality`, `how-to-let-go-of-negative-thoughts`. | The challenge chat: share what you did and noticed, never proof, and post even if you missed days. |
| queued | How to Find Time for Yourself as a Parent | `time-for-yourself-as-a-parent` | how to find time for yourself as a mum | "I lose my evening every night at bedtime", "kids only want me", "is it unreasonable to want a weekend alone" | Not an hour of self-care, twenty minutes protected before the day claims it, or before bed. 6 or 6:30, never 5am. The before-bed fallback. Links: hub, `the-20-minute-rule-for-self-belief`, `morning-routine-that-changed-my-life`, `when-20-minutes-feels-like-too-much`. | Day 2 and days 3 to 10: the twenty minutes, daily. |
| queued | Dad Rage and the Short Fuse Nobody Talks About | `dad-rage-short-fuse` | dad anger with kids | "today I feel like I failed as a father", "dads of toddlers, completely warped", running on three hours' sleep | Harry's own snapping, in the bible's exact words only. The fuse got shorter because the practice stopped (belief 23). Links: hub, `what-to-do-with-anger-you-cannot-act-on`, `mental-state-checklist`, plus `mum-rage` if live. | Day 21, catching the snap. |
| queued | I Don't Like Who I'm Becoming as a Parent | `dont-like-who-im-becoming-as-a-parent` | I don't like the parent I've become | "I don't like who I'm becoming", "what's wrong with me", patient all day then gone at night | Belief 1: the angry thoughts are not you. Stuck is not the same as lost. Drift is reversible. Links: hub, `feeling-stuck-in-life`, `you-are-enough`, `rebuild-trust-in-yourself`. | Day 1, set a goal about who you want to be at bedtime. |

## Week 3

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | Touched Out: When You Have Nothing Left by Bedtime | `touched-out` | touched out meaning | "touched out", baby in a carrier all day, "kids only want me" | Explain the term plainly. It is a feeling with a body location, not a flaw or a lack of love. Harry has no touched-out story, so do not give him one. Links: hub, `where-you-feel-feelings-in-your-body`, `why-you-feel-guilty-resting`, `is-setting-boundaries-selfish`. | Day 11, ten minutes of sitting still with no expected outcome. |
| queued | Survival Mode Parenting: How to Get Out of It | `survival-mode-parenting` | survival mode parenting | "survival mode for years", "we weren't meant to raise children like this", no village, "ground zero" | Survival mode is capacity. The season may have to change, but the smaller version is always available. No promised timeline. Links: hub, `micro-habits-vs-big-life-changes`, `how-to-start-again-after-stopping`, `when-20-minutes-feels-like-too-much`. | Days 3 to 10, the same small thing every day. |
| queued | Feeling Like a Bad Mum: Why That Thought Is Not the Truth | `feeling-like-a-bad-mum` | I feel like a bad mum | "I'm a crap mom", "I feel like a terrible mom", "I feel horrible" after a small blow-up | Belief 7, not good enough as a false reality, applied to the verdict "bad mum". Different from mum guilt: this is the identity, not the event. Links: hub, `why-not-good-enough-is-a-false-reality`, `you-are-enough`, `how-to-stop-doubting-yourself`. | The challenge chat: share what you did and noticed, without proving anything. |
| queued | Low Confidence After Having a Baby | `low-confidence-after-having-a-baby` | low self esteem after having a baby | "I feel like a Shrek mom in a world of hot moms", "still mourning my body", laughed at for being a stay at home mum | Self-belief is the belief you will do what you say (belief 12). Rebuild it with small promises kept. Postnatal paragraph with GP or health visitor. No body or diet talk about the reader. Links: hub, `how-to-build-self-belief`, `what-is-self-belief`, `how-to-keep-a-promise-to-yourself`. | Day 1, a small 30 day goal you fully control, then keep it. |
| queued | Comparing Yourself to Other Parents at the School Gate | `comparing-yourself-to-other-parents` | comparing myself to other mums | "Shrek mom vs hot moms", "other moms make me feel neglectful", park troubles with other parents | In-person comparison, distinct from `stop-comparing-yourself-on-social-media`, which it links. Borrowed self-worth; essence and appearance. Links: hub, `stop-comparing-yourself-on-social-media`, `self-worth-vs-self-esteem-vs-confidence`, `how-to-stop-caring-what-people-think`. | The group has no streaks, no ticks and no leaderboard, by design. |

## Week 4

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | Parenting Anxiety: When You Feel Scared All the Time | `parenting-anxiety` | anxiety as a parent | "how am I supposed to protect my family", "I almost lost my child and can't get over it", "tired of being scared all the time" | Fear is a real feeling and a false reality about the future (belief 7). Let it go in the body first. Strong GP line, never diagnose. Meditation safety note if meditation is taught. Links: hub, `where-you-feel-feelings-in-your-body`, `how-to-let-go-of-negative-thoughts`, `why-meditation-makes-you-feel-worse`. | Day 11, meditation introduced gently, with the safety note. |
| queued | How to Be a Calmer Parent in the Moment | `how-to-be-a-calmer-parent` | how to be a calmer parent | 58 minutes as a tantrum hostage, 25 minutes to put shoes on, losing it by 10am | The one-minute version: catch it, let it go, ask what's true, then respond. Distinct from the yelling post: this is the in-the-moment skill, not the pattern. Links: hub, `how-to-stop-yelling-at-your-kids` if live, `mental-state-checklist`, `where-you-feel-feelings-in-your-body`. | Day 21, catching the snap. |
| queued | The Mental Load: Why You Are Exhausted Even Sitting Down | `mental-load-exhaustion` | mental load exhaustion | a spreadsheet of every household task after snapping, "meal decision fatigue", "I didn't know I needed to plan that" | The busy brain he did not know how to clear. Decision fatigue. Never relationship advice or fixing a partner. Links: hub, `decision-fatigue-explained`, `how-to-stop-overthinking-small-decisions`, `thinking-vs-overthinking`. | Day 25, habits: look at what drains you and pick three. |
| queued | Why You Cannot Switch Off After the Kids Are in Bed | `cant-switch-off-after-kids-bed` | can't switch off at night | phone in face all evening, "I lose my evening", busy brain at 10pm | The busy brain; scrolling as escape (belief 2). Twenty minutes of letting-go meditation before bed is his fallback. Sleep problems were a symptom he had: no sleep advice, GP for anything medical. Links: hub, `morning-routine-that-changed-my-life`, `how-to-meditate-when-you-cannot-concentrate`, `stop-replaying-conversations`. | Day 25, phone off at 9pm is top of the habits list (steered, never forced). |
| queued | Working Parent Guilt: Failing at Work and at Home | `working-parent-guilt` | working mum guilt | "WFH as a parent feels like failing two jobs at once", "career moms, is doubt normal", "upset I did not go to work" | Two verdicts, both appearance. Quiet burnout from his twelve years. Links: hub, `mum-guilt` if live, `how-to-take-feedback-at-work`, `why-you-feel-guilty-resting`, `/confidence-coaching-at-work`. | Days 3 to 10, twenty minutes that is not for work or the kids. |

## Week 5

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | Self-Care for Busy Parents That Is Not Another Job | `self-care-for-busy-parents` | self care for busy parents | "most unhinged burnout tips", drowning in laundry, a weekend alone in a hotel | THE WORK's Lifestyle pillar held out of self-respect, not as a regime (beliefs 17, 18). Kindness to yourself without health prescriptions. Links: hub, `why-discipline-is-a-negative-mindset`, `the-20-minute-rule-for-self-belief`, `micro-habits-vs-big-life-changes`. | Day 25, pick three habits from the list. |
| queued | How to Meditate With Young Kids in the House | `meditate-with-young-kids` | how to meditate as a busy parent | no time, kids only want me, evenings gone | His exact method: count every breath to ten, smile and go back to one. Before-bed fallback. His set up (eyes closed looking up). Meditation safety note in full. Links: hub, `how-to-meditate-when-you-cannot-concentrate`, `why-meditation-makes-you-feel-worse`, `mental-state-checklist`. | Days 11 to 20, ten minutes a day, then twenty from Day 22. |
| queued | When Do You Get Your Life Back After Kids? An Honest Answer | `get-your-life-back-after-kids` | when do you get your life back after having kids | "miss my old life", kids getting older and feeling sad, dread about a second, "it's worth it, I promise" | He restarted once out of the toddler years, and says so. But never promise a timeline, and the smaller version is available now (beliefs 21, 24). Links: hub, `feeling-stuck-in-life`, `how-to-start-again-after-stopping`, `lost-myself-after-having-kids` if live. | Day 2, the twenty starts now, not when life frees up. |
| queued | Not Enjoying Parenthood: Is Something Wrong With Me? | `not-enjoying-parenthood` | I don't enjoy being a parent | "I'm a crap mom and hate the weekends with my toddler", "having a baby was stupid", "we can't stand our almost 3 year old", "regretting my second" | Honest and unshocked. Feelings are not a verdict. Strong postnatal depression paragraph: common, treatable, GP or health visitor first, alongside this. Links: hub, `why-not-good-enough-is-a-false-reality`, `you-are-enough`, `how-to-let-go-of-negative-thoughts`. | The chat: other parents who will not judge you for saying it. |
| queued | Snapping at Your Partner When the Stress Has Nowhere to Go | `snapping-at-your-partner` | why do I snap at my partner | snapping at a husband over the mental load, "gaming resentment", survival-mode marriage | Harry snapped at his wife. That fact only: no incident, nothing about her reaction. Venting is one of the four options and it does not remove the feeling (belief 2). Not relationship counselling. Links: hub, `what-to-do-with-anger-you-cannot-act-on`, `freezing-in-difficult-conversations`, `is-setting-boundaries-selfish`. | Day 21, catching the snap before it lands on someone. |

## Week 6

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | Two Under Five: Getting Through the Hardest Years | `two-under-five` | two under five survival | "a 3 month old and a 3 year old is just exhausting", "dads of toddlers, warped", dread before a second child | His exact season: two kids under school age, the practice gone, stuck following from that. Capacity, never failure. Links: hub, `when-20-minutes-feels-like-too-much`, `survival-mode-parenting` if live, `burnout-and-self-belief`. | Days 3 to 10, the smallest honest version, every day. |
| queued | Second-Guessing Every Parenting Decision | `second-guessing-parenting-decisions` | second guessing myself as a parent | "was I too harsh?", "did I mishandle it?", "is it unreasonable?", "am I being selfish?" | Overthinking as the need to be certain and right, a feeling to let go, not a fact about the decision. Links: hub, `/overthinking-and-decision-coaching`, `first-instinct-or-think-it-through`, `trust-your-gut-instead-of-overthinking`. | Day 1, a goal in your control means fewer decisions to doubt. |
| queued | School Gate Anxiety: Feeling Awkward Around Other Parents | `school-gate-anxiety` | school gate anxiety | "I never knew how awkward I am until I got involved in my 4 year old's school", small talk at the park, social anxiety threads | Performing for approval was his people-pleasing. Drop the performance; people find you more interesting, not less. Links: hub, `how-to-stop-people-pleasing`, `confidence-disappears-around-certain-people`, `comparing-yourself-to-other-parents` if live. | The group is somewhere to practise being yourself with other parents, no performance needed. |
| queued | Crying From Parenting Stress: When It All Comes Out | `crying-from-parenting-stress` | crying from stress as a parent | sitting in the car crying, crying on yet another holiday, "just got emotionally destroyed" | Tears as the feeling running out, closer to letting go than to failing (beliefs 2, 3). Samaritans and GP line for anyone who cannot cope. Links: hub, `why-you-feel-worse-after-letting-go`, `where-you-feel-feelings-in-your-body`, `how-to-let-go-of-negative-thoughts`. | Day 21, letting a feeling sit until it runs out. |
| queued | Scrolling to Escape the Kids: Why It Does Not Recharge You | `scrolling-to-escape-parenting` | why do I scroll my phone so much as a parent | "to the dads who comment put your phone down, thank you", phone in face every evening, weaning a kid off YouTube | Escape is one of the four options; it manages the feeling, it does not remove it (belief 2). No shaming. The park with no phone in his hand. Links: hub, `stop-comparing-yourself-on-social-media`, `how-to-let-go-of-negative-thoughts`, `why-you-feel-guilty-resting`. | Day 25, phone off at 9pm. |

## Week 7

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | No Patience With Your Toddler? Look at Your Own Tank First | `no-patience-with-toddler` | no patience with my toddler | "losing my patience", patient all day and gone on low sleep, 25 minutes for shoes | The tank, not the toddler. Capacity, the stacked feelings, the daily twenty as refilling. No toddler behaviour tips. Links: hub, `how-to-be-a-calmer-parent` if live, `the-20-minute-rule-for-self-belief`, `where-you-feel-feelings-in-your-body`. | Days 3 to 10, the twenty as the thing that refills you. |
| queued | Feeling Alone as a Parent, Even With People Around | `feeling-alone-as-a-parent` | feeling lonely as a parent | "I feel alone in this", "well, the wife made friends, now what", no village | Harry has no loneliness story: write from the beliefs, not from invented experience. Connection over approval. Links: hub, `when-a-friendship-costs-you`, `how-to-stop-people-pleasing`, `confidence-disappears-around-certain-people`. | The group: other parents doing the same twenty minutes, sharing what they noticed. |
| queued | Single Parent Overwhelm: Small Steps When It Is All on You | `single-parent-overwhelm` | overwhelmed single mum | "single mom, finally snapped", "I'm tired, boss", crying on a holiday alone | Be honest that Harry is not a single parent and does not know that load. Capacity at its sharpest; the smallest version. Samaritans line. Links: hub, `when-20-minutes-feels-like-too-much`, `micro-habits-vs-big-life-changes`, `why-you-feel-guilty-resting`. | Day 2, a twenty that fits the life you actually have. |
| queued | Feeling Like a Failure as a Dad | `feeling-like-a-failure-as-a-dad` | feeling like a failure as a dad | "today I feel like I failed as a father", "I ruined my life", dads crying in the car | Leans to dads, his own story: the stuck years, the snapping, the way back. Failure as a verdict, not a fact. Links: hub, `rebuild-trust-in-yourself`, `fear-of-failure`, `you-are-enough`. | Day 1, one goal you can keep, so you have evidence again. |
| queued | You Do Not Have to Be a Perfect Parent to Be Enough | `you-dont-have-to-be-a-perfect-parent` | perfectionism as a parent | "the internet has unleashed monster parents", the master list for raising kids, "how do you not become a mess?" | Belief 10, you are enough as you are, aimed at the parent. Perfectionism as discipline in disguise. Links: hub, `you-are-enough`, `self-worth-vs-self-esteem-vs-confidence`, `why-discipline-is-a-negative-mindset`. | The chat: post even on the days you missed. |

## Week 8

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | After You Lose It With Your Kids: What to Do With the Guilt | `after-losing-it-with-your-kids` | what to do after yelling at your child | "I feel horrible" after yelling over the marker on the chair, "it's the repair that matters" | The parent's side: let the guilt go before you say sorry, so the apology is clean, not a plea. Saying sorry to a child is mentioned plainly, not taught as a technique. Links: hub, `rebuild-trust-in-yourself`, `how-to-stop-yelling-at-your-kids` if live, `why-you-feel-worse-after-letting-go`. | Day 21, catching the snap next time. |
| queued | Raised by Shouting Parents? Changing the Pattern Starts With You | `raised-by-shouting-parents` | how to not become my parents | "I grew up screamed at for everything", new parents scared of repeating it, "cycle breakers" | Belief 8: people are shaped by upbringing and fear, which explains, never excuses. Let the old feeling go rather than fight it. Point to trained support for trauma, alongside this. Links: hub, `how-to-let-go-of-negative-thoughts`, `what-to-do-with-anger-you-cannot-act-on`, `letting-go-is-not-giving-up`. | Day 21, letting go of the feeling, not the history. |
| queued | Resentment as a Parent: What to Do With It | `resentment-as-a-parent` | feeling resentful as a parent | "gaming resentment", the mental load spreadsheet, "a marriage that became survival mode" | Resentment as an unreleased feeling with a want underneath (belief 4). Let it go, then ask honestly for what you need. Never relationship counselling. Links: hub, `is-setting-boundaries-selfish`, `how-to-say-no-without-explaining`, `what-to-do-with-anger-you-cannot-act-on`. | Day 25, look at what drains you. |
| queued | Asking for Help as a Parent When You Think You Should Cope | `asking-for-help-as-a-parent` | why is it so hard to ask for help as a mum | "how do single parents do anything", help from my mum vs my mother-in-law, a weekend alone | Approval and security as the wants underneath (belief 4). Asking is not failing. Links: hub, `how-to-stop-people-pleasing`, `is-setting-boundaries-selfish`, `how-to-ask-for-what-you-want-at-work`. | DM Harry or post in the group: asking is welcome there. |
| queued | Stay-at-Home Parent Confidence When Nobody Sees the Work | `stay-at-home-parent-confidence` | stay at home mum low self esteem | "the pediatrician laughed at me for being a stay at home mom", a stay at home dad at the park, "do you regret being a SAHM?" | Self-worth not tied to a job title. Links: hub, `what-do-you-do-question-confidence`, `self-worth-vs-self-esteem-vs-confidence`, `you-are-enough`. | The twenty minutes as work done for you, unseen. |

## Week 9

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | Going Back to Work After a Baby With No Confidence | `back-to-work-after-baby-confidence` | no confidence going back to work after maternity leave | "career moms, is doubt normal", "became a SAHM, quickly realised it's not for me", working from home with a toddler | Self-doubt gets loudest right before you grow (belief 16). Write for mums and for dads back from paternity or shared leave. Links: hub, `/confidence-coaching-at-work`, `how-to-speak-up-in-meetings`, `what-is-imposter-syndrome`, `self-doubt-before-you-grow`. | Day 1, a goal about how you want to feel, not how you perform. |
| queued | A Morning Routine for Busy Parents (Not a 5am One) | `morning-routine-for-busy-parents` | morning routine for busy mums | no time, the master list, "I lose my evenings" | Congruence trap: not 5am. Protect an hour, or twenty minutes, before the day claims it. His 6 or 6:30 and 20/20/20 as his, never a prescription. Invent nothing about when his kids wake. Distinct from `morning-routine-that-changed-my-life`, which it links. Links: hub, `morning-routine-that-changed-my-life`, `the-20-minute-rule-for-self-belief`, `why-discipline-is-a-negative-mindset`. | Day 2, pick your twenty and when it happens. |
| queued | Why Parenting Advice Makes You Feel Worse | `why-parenting-advice-makes-you-feel-worse` | conflicting parenting advice overwhelm | the master list, screen time guidance updates, "monster parents", "you'll miss this" posts | An outside recipe, when the answer is inside (belief 11). Research as a way to avoid deciding. Never criticise specific experts or health guidance. Links: hub, `analysis-paralysis`, `how-to-stop-caring-what-people-think`, `trust-your-gut-instead-of-overthinking`. | The group: no recipe, just your twenty and what you notice. |
| queued | Self-Doubt as a Parent: Why It Is Loudest When You Care Most | `parenting-self-doubt` | self doubt as a mother | "what have I done wrong?", "am I a terrible parent?", "was I too harsh?" | Volume tells you proximity, not accuracy (belief 16). Links: hub, `self-doubt-before-you-grow`, `how-to-stop-doubting-yourself`, `/overcome-self-doubt-coaching`. | Day 1, evidence you keep your word. |
| queued | The Default Parent: When the Kids Only Want You | `default-parent-exhaustion` | default parent burnout | "kids only want me and my mental health has deteriorated", favouritism toward one parent, bedtime hostage | Capacity and the guilt of wanting a break. Not relationship advice. Links: hub, `parental-burnout` if live, `mental-load-exhaustion` if live, `is-setting-boundaries-selfish`. | Day 2, twenty minutes that are yours. |

## Week 10

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | Why Small Things Set You Off as a Parent | `small-things-set-you-off` | why do little things make me so angry | a meltdown over spilled coffee, shoes taking 25 minutes, simmering rage over the bathroom | The last straw: unreleased feelings pile up until a small thing tips it (belief 23). Links: hub, `what-to-do-with-anger-you-cannot-act-on`, `where-you-feel-feelings-in-your-body`, `stop-replaying-conversations`. | Day 21, letting go daily so the pile does not build. |
| queued | How to Be More Present With Your Kids When Your Head Is Elsewhere | `being-present-with-your-kids` | how to be more present with my kids | "put your phone down", "take the opportunity to play at the pool", doing things for the last time as a family | His "present with the kids" and the park with no phone, as where he is now, never promised. The busy brain as the thing in the way. Links: hub, `morning-routine-that-changed-my-life`, `mental-state-checklist`, `how-to-meditate-when-you-cannot-concentrate`. | Days 11 to 20, meditation as practice for being here. |
| queued | Finding Joy in Parenting When It Feels Like a Grind | `finding-joy-in-parenting` | how to enjoy parenting more | "I'm a crap mom and hate weekends", "it's worth it, I promise", the bittersweet ache of them growing | His joy at small things, as his, not promised. Congruence trap: not "just think positive". Joy is unblocked, not chased (belief 11). Links: hub, `how-to-let-go-of-negative-thoughts`, `you-are-enough`, `how-to-find-your-why`. | Day 30's free next steps: going deeper with meditation and THE WORK. |
| queued | How to Stop Worrying What Other Parents Think of You | `worrying-what-other-parents-think` | worried what other parents think of me | "judged on an airplane by a fellow toddler parent", "other moms make me feel neglectful", birthday party RSVPs | Judgement of your choices, distinct from comparison (row 15). You will not stop caring; you can stop obeying it. Links: hub, `how-to-stop-caring-what-people-think`, `how-to-stop-people-pleasing`, `comparing-yourself-to-other-parents` if live. | The group: share, not prove. |
| queued | Watching Your Child Struggle Without Falling Apart Yourself | `watching-your-child-struggle` | how to cope watching your child struggle | "letting him fail is devastating", nobody came to her birthday party, a 15 year old with no friend group | The parent's own feeling. Let go of the result, not the effort (THE WORK, belief 29). Not advice on the child's situation. Links: hub, `letting-go-is-not-giving-up`, `how-to-let-go-of-negative-thoughts`, `fear-of-failure`. | Day 21, letting go of a feeling you cannot fix. |

## Week 11

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | When Your Child's Behaviour Makes You Doubt Yourself | `child-behaviour-parent-self-doubt` | is it my fault my child behaves badly | "that kid" at nursery, "I don't know what I've done wrong", "my 5 year old is so mean to me" | The parent's self-blame, never the child's behaviour. GP, health visitor or school for the child, alongside this. Links: hub, `why-not-good-enough-is-a-false-reality`, `how-to-stop-doubting-yourself`, `/overcome-self-doubt-coaching`. | Day 1, a goal about you, not about them. |
| queued | Body Confidence After Kids, Without Diet Talk | `body-confidence-after-kids` | body confidence after having a baby | "20 months postpartum and still mourning my body", a swimsuit and embarrassment, loving your body through your child | "Feeling fat" is Harry's word about himself only, never the reader. No diet, weight loss or exercise prescriptions. Essence and appearance; you are enough. GP for anything medical. Links: hub, `you-are-enough`, `self-worth-vs-self-esteem-vs-confidence`, `stop-comparing-yourself-on-social-media`. | Day 2, a twenty that feels good, not one that punishes. |
| queued | Stuck in a Rut as a Parent: Going Through the Motions | `stuck-in-a-rut-as-a-parent` | feeling stuck as a mum | "I feel like I'm not doing life correctly", going through the motions, survival mode | Stuck is not the same as lost. His six years of going through the motions, in bible words. Links: hub, `feeling-stuck-in-life`, `feeling-lost-in-your-30s`, `how-to-start-again-after-stopping`. | Days 3 to 10: doing comes first, belief follows after. |
| queued | Social Anxiety as a Parent: Parties, Playdates and Small Talk | `social-anxiety-as-a-parent` | social anxiety as a mum | hosting a first playdate and needing an etiquette check, RSVPs not coming back, small talk at kids' parties | Distinct from school gate anxiety (row 28): hosting and parties. Approval as the want; let the fear go before you walk in. Never diagnose social anxiety. Links: hub, `how-to-stop-people-pleasing`, `freezing-in-difficult-conversations`, `school-gate-anxiety` if live. | Day 21, letting the fear go before you walk in. |
| queued | Stop Beating Yourself Up as a Parent | `stop-beating-yourself-up-as-a-parent` | how to stop beating yourself up as a parent | "I just hate myself right now" after a fall, "I feel horrible", "I failed as a father" | Step 5, back yourself, don't beat yourself. Beating yourself up makes the next snap more likely, not less. Links: hub, `why-discipline-is-a-negative-mindset`, `rebuild-trust-in-yourself`, `how-to-keep-a-promise-to-yourself`. | The missed-day rule: carry on at the next day, never restart. |

## Week 12

| Status | Working title | Slug | Primary keyword (intent) | Reddit themes | Angle and must-links | Skool hook |
| --- | --- | --- | --- | --- | --- | --- |
| queued | Looking After Yourself With a Newborn | `looking-after-yourself-with-a-newborn` | how to look after yourself with a newborn | "baby blues approaching PPD territory", "I miss the newborn stage", bottle duty at night | Anti-hype: Harry's own practice fell away with his first, and he says so. The smaller version, with belief 21's context. Strong postnatal paragraph. Links: hub, `when-20-minutes-feels-like-too-much`, `the-20-minute-rule-for-self-belief`, `how-to-start-again-after-stopping`. | Join when you are ready; the challenge never expires and you never restart. |
| queued | Emotionally Exhausted by Your Teenager: Looking After Yourself | `emotionally-exhausted-by-your-teenager` | emotionally exhausted parent of a teenager | "a 13 year old daughter is so emotionally draining", "sweet little girl turned mean tween", a teen standing over the bed at 2am | Harry's kids are young: say so, and write from the beliefs, not from experience. The parent's state only. Links: hub, `letting-go-is-not-giving-up`, `is-setting-boundaries-selfish`, `how-to-let-go-of-negative-thoughts`. | Day 21, letting go of what you cannot control. |

---

## Topping up the queue

When fewer than ten rows are queued:

1. List every live post (`lib/manual-posts.ts`) so nothing gets written twice.
2. Run fresh Reddit research with the same Apify Actor and caps, new searches and new
   subreddits (ideas in `content-research/reddit-parenting-confidence/SUMMARY.md`). Quote the cost
   to Harry first. The unattended run never spends Apify credit by itself.
3. Check real demand for each new phrase: Search Console data
   (`https://seo-keyword-dashboard.vercel.app/api/gsc/keywords?days=28`), Google autocomplete and
   People Also Ask.
4. Add weeks to the bottom of this file in the same format, five rows a week.
