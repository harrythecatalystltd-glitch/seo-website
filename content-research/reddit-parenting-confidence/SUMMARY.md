# Reddit research: parents struggling with confidence, overwhelm and stress

Gathered 11 December 2026 for the weekday parent blog run (`CONTENT-PLAN-PARENTS.md`,
`content-pipeline/parent-blogs.md`). It answers one question: how do busy parents describe
their own stress, confidence and overwhelm, in their own words, and what are they asking?

## How it was gathered

- **Tool:** Apify Actor `automation-lab/reddit-scraper`, run `yMkdVlmVoRwxTP1AU`, on the Catalyst
  Apify account's free monthly credit. Cost about $1.44 (294 posts at $0.00115, 1,469 comments at
  $0.00075, plus a $0.003 start fee). Hard cap was $2.50.
- **What it searched:** 20 subreddit searches, top posts of the last year (all time for the two
  smallest), 15 posts each, the top 5 comments on each post. The exact input is in `input.json`.
  | Subreddit | Searches |
  | --- | --- |
  | r/Parenting | overwhelmed, yelling, time for myself, anxiety |
  | r/Mommit | lost myself, mom guilt, confidence, touched out |
  | r/daddit | stressed, lost myself, snapped |
  | r/beyondthebump | identity, anxious |
  | r/toddlers | losing my patience |
  | r/workingmoms | burnout |
  | r/SingleParents | overwhelmed |
  | r/selfimprovement | parent |
  | r/Anxiety | my kids |
  | r/socialanxiety | other parents |
  | r/confidence | mom OR dad |
- **Files here:**
  - `raw.json`, every post and comment. **Usernames, avatars and links were stripped before
    saving**, so nothing in the repo identifies a Reddit user.
  - `digest.md`, the same data readable by subreddit, built by `node digest.mjs`.
  - `input.json`, the Actor input, so the scrape can be repeated.

**Limits, said honestly.** "Top of the year" pulls in a lot of viral posts that are not about the
parent's own state (custody, school politics, funny stories). Roughly half the 294 posts are on
topic. The theme counts below are keyword matches across titles and post bodies, so they show
weight, not precise numbers. US posters outnumber UK ones, so the plan uses UK words (mum, school
run, school gate, nursery, health visitor) and UK search phrasing.

## Rules for using this research

These are repeated in the plan and the pipeline, and they are not optional.

1. **Never quote Reddit in a post.** No sentences lifted from a post or comment, no usernames, no
   links to threads. The research shapes the topics, titles, H2s and FAQs. It is not content.
2. **Never turn the scrape into a statistic.** "A lot of parents say" is fine. "62 percent of
   parents" is invented.
3. **Never present a Reddit story as Harry's.** The story bank (bible, Section 3) is still the
   only source of personal detail.
4. **Parenting advice is out of scope.** Many threads ask how to handle a child. The site only
   writes about the parent's own state. Child health, behaviour or development goes to a GP,
   health visitor or school.

## What parents actually say: the ten themes

Each theme lists rough weight (posts touching it, keyword match), how people phrase it, and what
they are really asking. Short phrases are paraphrased or trimmed from titles for reference only.

### 1. Yelling, snapping and the guilt afterwards (heaviest theme)
About 57 posts on yelling or snapping, 79 on anger, temper or patience.
- Phrasing: "I keep yelling at my kids and I don't like who I'm becoming", "is it really that hard
  to not yell", "I lose my temper by 10am every day", "my daughter doesn't deserve such an angry
  mother", "today I feel like I failed as a father", "single mum, finally snapped", "I feel
  horrible" after yelling over something small.
- The pattern: patient all day, then low sleep plus one small thing (spilled coffee, shoes taking
  25 minutes) and it goes. Then guilt at bedtime and a promise to do better tomorrow.
- New parents raised by shouting parents are scared of repeating it.
- Top comments push "repair and apologise" and "walk away and breathe". Nobody talks about what
  is stacked up underneath, which is exactly the Catalyst Method's gap: catch it earlier, let it
  go in the body, then the plain facts.
- **Harry's match:** "snapping at his wife and taking it out on the kids" is in the story bank.
  Day 1 of the Skool challenge uses "not snapping at the kids at bedtime" as its example goal, and
  Day 21 teaches letting go as catching the snap.

### 2. Overwhelm, exhaustion and survival mode
About 104 posts.
- Phrasing: "parenting a 3 month old and 3 year old is just exhausting", "dads of toddlers, is
  anyone else just completely warped", "sitting in my car crying", "survival mode for 15 years",
  "a marriage that slowly became survival mode", "we weren't meant to raise children like this"
  (no village, no help), "it's ground zero, you're just in it right now".
- The ask: is this normal, does it get easier, when.
- **Harry's match:** the chaos period of two kids under school age, capacity not failure (belief
  24). The single most relatable thing he has, per the bible.

### 3. No time or space for yourself
About 95 posts.
- Phrasing: "I lose my evening every night I put my 3 year old to sleep", "held hostage at
  bedtime for years", "kids only want me and my mental health has deteriorated", "is it
  unreasonable to ask for a weekend alone", "touched out", phone in face all evening because it is
  the only escape.
- **Harry's match:** 6 or 6:30, 20/20/20, the before-bed fallback, the twenty minutes as the bar.

### 4. Guilt: mum guilt, dad guilt, "bad parent"
About 66 posts.
- Phrasing: "mom guilt", "I didn't expect the guilt to show up over something this small", "I'm a
  crap mom and hate spending the weekend with my toddler", "I feel like a terrible mom", "you'll
  miss this someday posts are guilt trips", "upset I did not go to work".
- The ask: is something wrong with me for not enjoying this.
- **Harry's match:** belief 7 (not good enough is a false reality), essence and appearance.

### 5. Losing yourself and your identity
About 18 posts, but very high emotion and long threads.
- Phrasing: "losing myself", "I feel I lost my personality postpartum", "does anyone else miss
  their old life", "moms who don't define themselves by motherhood, please talk to me", "I'm a bit
  lost".
- **Harry's match:** the six stuck years ("further from the person he had become while travelling
  than he realised") and belief 11: you do not need to find anything.

### 6. Anxiety as a parent
About 110 posts, the widest theme because it includes general anxiety threads.
- Phrasing: "how the hell am I supposed to protect my family in this world", "I almost lost my
  child and I cannot get over it", "I'm so tired of being scared all the time", "other moms make
  me feel neglectful for not being clinically anxious", postpartum anxiety with a newborn.
- Care needed: a lot of this is clinical (PTSD after birth, panic attacks). Point to a GP, midwife
  or health visitor every time. Never diagnose.

### 7. Comparison and judgement from other parents
About 33 posts.
- Phrasing: "I feel like a Shrek mom in a world of hot moms", "judged on an airplane by a fellow
  toddler parent", "I never knew how awkward I am until I started going to my 4 year old's
  school", a stay at home dad getting odd looks at the park, "baby's pediatrician laughed at me
  for being a stay at home mom".
- **Harry's match:** performing for approval (his people-pleasing story), belief 4 (approval).

### 8. Working parents: failing at two jobs
Smaller (r/workingmoms plus scattered posts) but very high intent.
- Phrasing: "working from home as a parent feels like failing two jobs at once", "is this
  burnout", "burnout with no end in sight", "career moms, is doubt normal", "laid off and haven't
  been this relaxed in years".
- **Harry's match:** the quiet burnout of his twelve years in the same line of work.

### 9. The mental load and the partner who does not see it
- Phrasing: a spreadsheet of every household task after snapping at a husband, "meal decision
  fatigue", "gaming resentment", "a marriage that slowly became survival mode".
- Care needed: this is never relationship advice. The post is about the reader's busy brain and
  resentment, not about fixing their partner.

### 10. Social confidence around other parents
- Phrasing: first time hosting a playdate and needing an etiquette check, RSVPs not coming back
  for a birthday party, small talk at the park, r/socialanxiety threads about adult life and other
  parents.

## What this means for the plan

- **The highest-intent searches** match themes 1 to 4: how to stop yelling at my kids, mum rage,
  parental burnout, feeling overwhelmed as a parent, mum guilt, lost myself after having a baby.
  These lead the queue.
- **The gap in what ranks:** parenting sites answer "how do I handle my child". Almost nobody
  answers "what is going on in me, and what do I do with it", from a parent who lived it, with a
  named method. That is the angle for every post.
- **The natural route to the Skool group:** these readers already want two things the group
  offers, a small daily thing they can actually do (twenty minutes) and other parents in the same
  boat who will not judge them ("share, not prove", no streaks). Each plan row names the specific
  challenge day that answers its problem.
- **What stays out:** child behaviour, sleep training, feeding, custody, relationship
  counselling, and anything clinical beyond pointing to a GP.

## Topping it up later

When the plan runs low, run the same Actor with new searches (for example r/AskParents, r/UKParenting,
r/breakingmom, r/NewParents, r/Parents) and the same caps, save as a new dated folder beside this one,
and add rows to the bottom of `CONTENT-PLAN-PARENTS.md`. Quote the cost to Harry before running it.
