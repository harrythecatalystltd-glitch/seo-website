---
name: skool-group-review
description: Review and improve The Catalyst Method Skool group (skool.com/the-catalyst-method-6847) against what top Skool groups do, for joining (About page, card description, cover, gallery, video, join questions, rules) and for keeping people (onboarding, first action, weekly rhythm, levels, classroom, activity). Produces a scored review with fixes and ready-to-paste copy that passes the content bible. Trigger for "review my Skool group", "audit the Skool", "improve the About page", "why aren't people joining / posting / staying", "Skool retention", "Skool onboarding", "write the Skool description", "compare my Skool to others", or /skool-group-review.
---

# Skool group review

Reviews Harry's Skool group the way a stranger meets it, then the way a new member lives in it, and says exactly
what to change. Every piece of copy it writes is Harry's voice and passes `CONTENT-BIBLE.md`.

Group: https://www.skool.com/the-catalyst-method-6847 (About page: `/about`)

## Before anything else

1. **Read `CONTENT-BIBLE.md` in full.** It overrides this skill wherever they disagree. Sections that matter most
   here: 3 (story bank, invent nothing), 4 (voice, no em or en dashes, UK spelling), 6 (congruence traps), 7
   (disclaimers), 8 (business model).
2. **Check Section 8 for the current model.** As of 3 December 2026: everything is free, including the group.
   A paid 1-1 session exists for anyone who asks, and it is **never pitched**. So: no "book a call" posts, no
   invites on challenge days, no day 30 upsell, and never the line "I will never sell you anything". The
   October business plan and offer stack are not adopted. If Section 8 has changed since, it wins.
3. **The audience is busy parents** (Section 5), mums and dads, built on Harry's own stuck years in Section 3:
   stressed, overwhelmed, a busy brain, poor sleep, low confidence, self-doubt, feeling fat, snapping at his
   wife and taking it out on the kids, then meditation first and THE WORK to sort it. Follow the rules under
   that list, especially: never describe his wife's or kids' reactions, and never turn "feeling fat" toward
   the reader.
4. Read `references/benchmarks.md` (what top groups actually do, with numbers) and
   `references/retention-playbook.md` (how to keep people).
5. Read the latest file in `skool/reviews/` if one exists, so this review scores against the last one.

## Step 1. Collect the group's current state

Use the built-in browser. Open the About page, then run `references/about-extract.js` with the
`javascript_tool` on that tab. It returns the card description, About copy, gallery items (type, video host,
length), cover, join questions, rules count, tabs, reviews and member count.

Then, if Harry is signed in to Skool in the browser pane, also look at (read only, change nothing):

- Community tab: pinned posts, categories, the last 20 posts, how many have comments
- Classroom: course names, which are locked, what the first lesson is
- Calendar: anything scheduled in the next 14 days
- Members: total, and how many posted or commented in the last 7 days if visible
- Leaderboard / levels: what unlocks at which level

If he is not signed in, ask him to sign in in the pane, or review the public About page only and say so.
Never post, comment, change a setting, approve a member or send a DM. This is a review.

## Step 2. Optional: refresh the benchmarks

Only when Harry asks, or `references/benchmarks.md` is more than 3 months old. Use Apify:

- `blueskyscraper/skool-community-scraper`, mode `discover`, `price: free`, `language: english`,
  `discoverySort: top`, `minMembers: 300`, keywords from the niche (mindset, meditation, self improvement,
  parents, confidence, wellbeing), `maxItems` about 70. It returns join questions, levels, trailer video count,
  posts per week and new members per week.
- `crustapi/skool-community-scraper` with `startUrls` for full About copy of specific groups.
- Then the browser extract script across 15 to 20 About pages for gallery and video detail.

Cost is cents. Update `references/benchmarks.md` with the date, and never paste other groups' copy into
Harry's material. Learn the shape, write his own.

## Step 3. Score it

Score each area 0 to 2 (0 missing or wrong, 1 present but weak, 2 matches what the best groups do). Write the
evidence for each score in one line.

**A. Getting found and clicked (Discovery card)**
1. Card description says who it is for, what changes, and that it is free, inside 150 characters
2. Group name and icon readable at thumbnail size
3. Cover image present, sharp, face or brand, readable text

**B. Getting the join (About page)**
4. Hook line: the outcome, or the pain in the reader's own words
5. Who it is for, short list, and who it is not for
6. What's inside, ticked list, each line concrete
7. Harry's story in two or three lines, from the story bank only
8. The 30 Day Challenge named as the starting point, with its time frame
9. How to start, numbered, three steps or fewer
10. Length 120 to 250 words, short lines, reads at age 11
11. Professional support line in the group rules (GP, NHS 111, Samaritans 116 123). No "not a trained life coach" line anywhere (dropped 4 December 2026)
12. Gallery: video in slot 1, 90 seconds to 3 minutes, Harry to camera; at least 3 items in total
13. Gallery graphics: face plus 4 to 6 word promise, one highlighted word, same brand colours as the site

**C. The join itself**
14. Three join questions: where are you now, what is in the way, email with a reassurance
15. One question asks for a commitment to the first action (intro post, day 1 of the challenge)
16. 3 to 5 rules, written as the kind of room it is, not a list of threats

**D. The first 24 hours (activation)**
17. Pinned Start Here post that tells a new member the one thing to do next
18. Welcome post with a single prompt that is easy to answer
19. Start Here course: first lesson under 5 minutes, ends with an action
20. A personal welcome from Harry within one business day (a reply or a mention, not a DM blast)

**E. Keeping people (retention)**
21. A weekly rhythm members can predict (see the playbook), visible on the calendar
22. Categories that match what people actually post, 4 to 6 of them
23. Levels: something worth having unlocks at level 2, nothing important hidden above level 3
24. The challenge has a clear finish, and a next thing on day 31 that is not a pitch (the 1-1 is never offered here)
25. Activity: posts per week compared with member count (benchmarks Section 6)
26. A reason to come back each week that is not more content (a question, a check-in, a live session)

**F. Congruence (the bible)**
27. Nothing on the page, in the gallery or in the questions breaks a congruence trap in Section 6
28. No scarcity, no "free for now", no value stack, no testimonial wall, no streaks
29. Zero em dashes and en dashes, UK spelling
30. Nothing in Harry's profile or the group contradicts the story bank

Total out of 60. Give the total, and the score per area, because the areas tell him where to spend the week.

## Step 4. Write the fixes

For every 0 or 1, write the fix. Ranked by impact on joining and staying, not by area order. Each fix is:

- **What to change**, in one line
- **Where in Skool** (Settings > General, About page edit, Settings > Questions, Classroom, etc.)
- **The ready-to-paste copy or the exact spec** (image size, video length and script beats)
- **Why**, with the benchmark it rests on

Skool specs to use: cover 1084 x 576, icon 128 x 128 square, gallery up to 6 items (images or a video link
from YouTube, Vimeo, Loom or Wistia), card description 150 characters.

## Step 5. Write the copy

When copy is needed (card description, About, join questions, rules, welcome post, Start Here post, video
script), write it to these rules on top of the bible:

- First person, Harry. Short lines. One idea per line.
- The 30 Day Challenge is always named **The Catalyst Method 30 Day Challenge**, no colon, no dash.
- The daily practice is **twenty minutes, and five minutes still counts**. If Harry has decided on a 10 minute
  version for the group, it has to go in the bible first.
- **Missed day rule:** carry on at the next one, never restart. No streaks anywhere.
- No live calls, dates, member numbers or features promised unless Harry has confirmed them.
- No other group's copy, phrases or structure lifted word for word.
- Emoji: allowed sparingly as list markers (✅ for what's inside). Never in place of words.

Then run the bible's **Section 10 pre-publish checklist** on every piece and report pass or fail per line.
Lines that only apply to blog posts (TL;DR, internal links, FAQ) are marked "not applicable", not skipped
silently.

## Step 6. Save and report

Save the review to `skool/reviews/YYYY-MM-DD-review.md` with: the score table, the ranked fixes, the copy,
the checklist result, and a "since last review" line if there was one.

Publish it as an artifact only if Harry asks for a page to share. Otherwise give him the score, the top three
fixes and the file link in chat.

## Things this skill never does

- Changes anything in Skool. Harry makes the edits. The review tells him what and where.
- Edits the website (`app/`, `lib/`, `public/`). Skool work only, unless Harry says otherwise.
- Writes pricing, upsells, "book a call", or scarcity into group copy, or pitches the paid 1-1 session.
- Invents a member result, a testimonial, or a detail of Harry's life.
