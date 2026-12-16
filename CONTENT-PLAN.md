# Content Plan


> **Paused since 16 December 2026** (Harry: "i dont need that second run only the one"). The
> Friday weekly task is switched off, so nothing in this file is published until it is turned back
> on. Only the parent run (`CONTENT-PLAN-PARENTS.md`) publishes now.

The publishing queue for the weekly blog run. Every Friday the run publishes **two new posts**
from the new-post queue and **refreshes two existing posts** from the refresh queue.

Why the split (decided 19 October 2026): new posts were being indexed and reaching page one, but
for searches almost nobody makes. Posts already sitting at positions 5 to 15 on searches with
real volume are the fastest traffic available. Moving one from position 8 to position 3 roughly
triples its clicks.

**This file is the plan of record.** Reorder it, rewrite a title, or drop a row whenever you
like. The Friday run reads it, it never invents its own topics, and it never skips ahead.

Read alongside `CONTENT-BIBLE.md`, which governs what the writing is allowed to say.
This file only governs what gets written and in what order.

---

## How the queue works

1. The Friday run takes the first two new-post rows with status `queued`, in file order, and
   the first two refresh rows with status `queued`. The week headings below are only grouping.
2. It researches, writes, illustrates and publishes the new posts, and reworks the refreshes.
3. It changes new-post rows to `published YYYY-MM-DD` and refresh rows to
   `refreshed YYYY-MM-DD`, and commits this file with the posts.
4. If a row fails the quality gate twice, it is set to `blocked` with a reason and the run
   moves to the next queued row, so a single bad topic never stops a week going out.

Statuses: `queued`, `published YYYY-MM-DD`, `blocked: reason`, `skip`.

When fewer than eight `queued` new-post rows remain, the run adds a note to its summary asking
for the plan to be topped up. Refill it by running fresh keyword research against the live post list.

---

## Rules every queued post inherits

- **Never duplicate a live post.** The full list of what exists is in Section 9 of the bible.
  If a queued topic has drifted close to something already published, the run rewrites the
  angle rather than publishing a near duplicate.
- **Every post links to its cluster pillar page**, plus at least two related blog posts and
  the standard Skool CTA. Minimum five internal links.
- **Every post carries the personal angle.** The differentiator found in both rounds of
  keyword research is that nobody else in this niche writes from lived experience with a
  named method. A post that could have been written by any coach has missed the point.
- **Nothing is sold.** The free Skool group is the only CTA (since 10 December 2026). No email series sign-up. A plain text link to `/contact` is fine (since 11 December 2026), never a button. No "Contact Me" buttons, no WhatsApp, no phone number.

---

## Refresh queue

Existing posts that already rank 5 to 15 for a search with real volume. Baselines are Google
Search Console, last 28 days, taken the day the row was added, so the run log can show whether
the refresh worked.

| Status | Slug | Target search | Baseline (28 days) | What it needs |
| --- | --- | --- | --- | --- |
| refreshed 2026-12-11 | `how-to-keep-a-promise-to-yourself` | how to keep promises to yourself | 257 impressions, 2 clicks, position 8.6 | Only 1,071 words and no FAQ schema, so it fails the gate today. Grow to 2,000+, add a five-question FAQ with matching schema. Also ranks for "keeping promises to yourself". |
| refreshed 2026-12-11 | `what-is-self-belief` | what is self-belief | 192 impressions, 1 click, position 8.2 | Fails the gate on one FAQ answer that does not match its schema. Fix that. Rework title and description for clicks. Add a plain section on self-belief vs confidence, it ranks 9 for "belief vs confidence". |
| queued | `map-of-consciousness-explained-simply` | map of consciousness | 186 impressions, 1 click, position 6.9 | Only 1,085 words, no FAQ schema, meta description 217 characters. 305 impressions at position 11 over 120 days for "map of consciousness", plus "hawkins ladder". Section 7 applies hard: not science, no numbers for people, no muscle testing. |
| queued | `first-instinct-or-think-it-through` | first instinct meaning | 107 impressions, 0 clicks, position 7 | Passes the gate. Zero clicks from page one is a title and description problem. Answer "what does first instinct mean" in plain words near the top. |
| refreshed 2026-12-11 | `feeling-stuck-in-life` | feeling stuck in life | 1,540 impressions, 1 click, position 70.7 (90 days, taken 11 December 2026, not 28) | **Exception to the 5 to 15 rule, agreed by Harry 11 December 2026**, because it has the most demand on the site and ranks far too low. Re-angle for busy parents: the six stuck years were the parent years, so use the bible's stuck years symptoms and "What changed" lists, belief 24 (capacity, not failure), and link the parent hub `overwhelmed-as-a-parent` if live. Keep it for anyone stuck, not parents only. Check the title against what ranks on page one. |
| refreshed 2026-12-16 | `when-20-minutes-feels-like-too-much` | what to do when you cannot face your habit | No Search Console data, 0 impressions in the last 28 days (checked 11 December 2026) | **A fix, not a ranking refresh, added by Harry 11 December 2026**, so it sits outside the 5 to 15 rule. Fails the gate today: 873 words, no FAQ schema. Grow to 2,000+ with a five-question FAQ and matching schema. It says "Protect the streak" (H2 and body), which contradicts the bible's no-streaks rule: reword to "protect the promise, let the size flex" and rename the anchor. Lead with twenty minutes every day as the bar; five minutes only on a genuinely hard day, then back to twenty (belief 21). Add the busy parent angle and link `feeling-stuck-in-life`. |

Statuses: `queued`, `refreshed YYYY-MM-DD`, `blocked: reason`, `skip`.

**Refilling the refresh queue.** The run does this itself when fewer than two rows are queued, so
a week never goes out short. It is choosing from posts that already exist, by data, so it is not
inventing topics.

1. Fetch `https://seo-keyword-dashboard.vercel.app/api/gsc/pages?days=28` and
   `https://seo-keyword-dashboard.vercel.app/api/gsc/keywords?days=28`.
2. Take manual posts (in `lib/manual-posts.ts`) with average position 5 to 15, most
   impressions first. Skip any with `updatedAt` in the last 90 days, the legacy agency posts,
   and anything not in `lib/manual-posts.ts`.
3. Add rows in the format above with today's baseline, and say in the run summary that it did.

## Clusters and their pillar pages

| Cluster | Pillar page | What it covers |
| --- | --- | --- |
| Overthinking and decisions | `/overthinking-and-decision-coaching` | Decision fatigue, analysis paralysis, second-guessing, rumination |
| Confidence at work | `/confidence-coaching-at-work` | Speaking up, feedback, promotions, imposter feelings in a work context |
| Self-doubt | `/overcome-self-doubt-coaching` | The inner critic, fear of failure, self-sabotage, caring what people think |
| Self-belief | `/self-belief-coaching` | What self-belief is, how it grows, confidence vs arrogance |
| Letting go | `/blog/how-to-let-go-of-negative-thoughts` | The technique itself, feelings in the body, what to do with anger and guilt |
| Purpose and direction | `/blog/how-to-find-your-why` | Values, wanting, feeling behind, big life decisions |
| Habits and consistency | `/blog/the-20-minute-rule-for-self-belief` | Starting again, motivation, doing the work unseen |
| Relationships and boundaries | `/blog/how-to-stop-people-pleasing` | Saying no, comparison, costly friendships, supporting others |

---

## Week 1

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-09-04 | How to Stop Overthinking Small Decisions | `how-to-stop-overthinking-small-decisions` | how to stop overthinking small decisions | Overthinking | The small ones cost more than the big ones because there are hundreds of them. Link the overthinking pillar and the 20 minute rule. |
| published 2026-09-04 | What to Say When Someone Asks What You Do and You Feel Small | `what-do-you-do-question-confidence` | feeling embarrassed about my job | Confidence at work | The question is not about your job, it is about whether you have accepted your own answer. Link the work pillar and you-are-enough. |
| published 2026-09-04 | Why You Feel Worse Straight After Letting Go of a Feeling | `why-you-feel-worse-after-letting-go` | letting go feels worse at first | Letting go | The rebound nobody warns you about, and why it is not a sign it failed. Link the letting-go post and why-meditation-makes-you-feel-worse. |
| published 2026-09-04 | How to Stop Comparing Yourself to People on Social Media | `stop-comparing-yourself-on-social-media` | how to stop comparing yourself to others social media | Relationships | Comparison as borrowed self-worth, using the essence and appearance framing already live. Link self-worth-vs-self-esteem-vs-confidence. |

## Week 2

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-09-11 | Decision Fatigue: Why Your Choices Get Worse by Evening | `decision-fatigue-explained` | decision fatigue | Overthinking | Named in round one research as an owned term. Practical, not clinical. Link the overthinking pillar. |
| published 2026-09-11 | How to Speak Up in Meetings When Your Heart Is Pounding | `how-to-speak-up-in-meetings` | how to speak up in meetings confidence | Confidence at work | One sentence per meeting, not a personality transplant. Link the work pillar and what-is-imposter-syndrome. |
| published 2026-09-11 | Where You Actually Feel Feelings in Your Body | `where-you-feel-feelings-in-your-body` | where do you feel emotions in the body | Letting go | The core mechanic of the technique, given its own post. Link the letting-go post and the mental state checklist. |
| published 2026-09-11 | Is Setting Boundaries Selfish? | `is-setting-boundaries-selfish` | is setting boundaries selfish | Relationships | High volume question, no coverage on the site. Guilt after a boundary is not evidence you were wrong. Link how-to-stop-people-pleasing. |

## Week 3

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-09-18 | The Difference Between Thinking and Overthinking | `thinking-vs-overthinking` | difference between thinking and overthinking | Overthinking | A test you can apply in the moment: is new information arriving, or is it the same lap again. Link the overthinking pillar. |
| published 2026-09-18 | How to Take Feedback Without It Ruining Your Week | `how-to-take-feedback-at-work` | how to take criticism at work without taking it personally | Confidence at work | Separating the note from the verdict on you. Link the work pillar and self-worth-vs-self-esteem-vs-confidence. |
| published 2026-09-18 | What to Do With Anger You Cannot Act On | `what-to-do-with-anger-you-cannot-act-on` | how to deal with anger you can't express | Letting go | Suppress, vent, escape, or let go. The fourth option applied to anger specifically. Link the letting-go post. |
| published 2026-09-18 | How to Say No Without Explaining Yourself | `how-to-say-no-without-explaining` | how to say no without feeling guilty | Relationships | The over-explaining is the people-pleasing, not the no. Link how-to-stop-people-pleasing. |

## Week 4

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-09-25 | Should You Trust Your First Instinct or Think It Through? | `first-instinct-or-think-it-through` | should I trust my first instinct | Overthinking | Extends trust-your-gut without repeating it: when the first instinct is worth overriding. Link that post and the pillar. |
| published 2026-09-25 | How to Ask for What You Want at Work Without Feeling Pushy | `how-to-ask-for-what-you-want-at-work` | how to ask for a pay rise without feeling awkward | Confidence at work | Asking feels pushy in proportion to how little you think you deserve it. Link the work pillar. |
| published 2026-09-25 | Why Letting Go Is Not the Same as Giving Up | `letting-go-is-not-giving-up` | letting go vs giving up | Letting go | A congruence trap post. Letting go of the feeling, not the goal. Link the letting-go post and how-to-set-goals-that-give-you-energy. |
| published 2026-09-25 | What to Do When a Friendship Starts Costing You | `when-a-friendship-costs-you` | when a friendship becomes one sided | Relationships | Honest about the guilt of stepping back, no clean answers. Link how-to-stop-people-pleasing. |

## Week 5

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-10-02 | How to Make a Decision When Both Options Feel Wrong | `when-both-options-feel-wrong` | how to decide when both options are bad | Overthinking | The stuck point is usually the feeling, not the options. Link the overthinking pillar. |
| published 2026-10-02 | What to Do When You Freeze in a Difficult Conversation | `freezing-in-difficult-conversations` | why do I freeze in confrontation | Confidence at work | The freeze is a body response, so the fix is physical before it is verbal. Link the work pillar. |
| published 2026-10-02 | How to Stop Replaying Conversations in Your Head | `stop-replaying-conversations` | why do I replay conversations in my head | Overthinking | Rumination as a search for a verdict that is never coming. Link the overthinking pillar and the letting-go post. |
| published 2026-10-02 | Why You Feel Guilty for Resting | `why-you-feel-guilty-resting` | feeling guilty for resting | Habits | Rest guilt as an identity problem, tied to the discipline post. Link why-discipline-is-a-negative-mindset. |

## Week 6

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-10-09 | Analysis Paralysis: Why More Information Makes It Harder | `analysis-paralysis` | analysis paralysis how to overcome | Overthinking | Research as a socially acceptable way to avoid deciding. Link the overthinking pillar. |
| published 2026-10-09 | How to Handle Being Overlooked for a Promotion | `overlooked-for-promotion` | passed over for promotion how to deal with it | Confidence at work | Feel it first, then check the story, then decide. The method applied to a real work event. Link the work pillar. |
| published 2026-10-09 | Why Your Confidence Disappears Around Certain People | `confidence-disappears-around-certain-people` | why do I lose confidence around certain people | Self-doubt | Confidence is not a fixed quantity you carry, it is contextual. Link the self-doubt pillar. |
| published 2026-10-09 | How to Rebuild Trust in Yourself After You Let Yourself Down | `rebuild-trust-in-yourself` | how to trust yourself again after failing | Self-doubt | The promise-keeping mechanic applied to repair. Link how-to-keep-a-promise-to-yourself. |

## Week 7

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-10-16 | Fear of Failure: What It Is Actually Protecting You From | `fear-of-failure` | how to overcome fear of failure | Self-doubt | It protects the self-image, not you. Link the self-doubt pillar and self-doubt-before-you-grow. |
| published 2026-10-16 | How to Stop Caring What People Think, Realistically | `how-to-stop-caring-what-people-think` | how to stop caring what people think | Self-doubt | You will not stop caring. You can stop obeying it. Link the self-doubt pillar. |
| published 2026-10-16 | What to Do When You Do Not Know What You Want | `when-you-dont-know-what-you-want` | I don't know what I want in life | Purpose | Uses the loudest-doubt-as-a-map idea from self-doubt-before-you-grow. Link how-to-find-your-why. |
| published 2026-10-16 | How to Start Again After You Have Stopped | `how-to-start-again-after-stopping` | how to get back on track after giving up | Habits | Starting over feels productive because it delays the honest look. Link the 20 minute rule. |

## Week 8

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| published 2026-12-11 | Why Motivation Is the Worst Thing to Rely On | `why-motivation-fails` | why does motivation not last | Habits | Sits beside the discipline post without repeating it. Link why-discipline-is-a-negative-mindset and micro-habits-vs-big-life-changes. |
| published 2026-12-11 | How to Keep Going When Nobody Notices the Work | `keep-going-when-nobody-notices` | staying motivated when no one notices | Habits | The unseen stretch is where most of it happens. Link the 20 minute rule. |
| queued | How to Work Out What Actually Matters to You | `how-to-work-out-your-values` | how to identify your personal values | Purpose | A values exercise in the same shape as the why exercise, not a list of adjectives. Link how-to-find-your-why. |
| queued | Why Your Goals Keep Changing | `why-your-goals-keep-changing` | why do my goals keep changing | Purpose | Changing goals is often a values problem wearing a discipline costume. Link how-to-set-goals-that-give-you-energy. |

## Week 9

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| queued | What to Do When You Feel Behind Everyone Else | `feeling-behind-everyone-else` | feeling behind in life | Purpose | Extends feeling-lost-in-your-30s without repeating it: behind against whose timetable. Link that post. |
| queued | How to Take a Compliment Without Deflecting | `how-to-take-a-compliment` | why can't I accept compliments | Self-doubt | Deflecting is the self-image defending itself. Link the self-doubt pillar and you-are-enough. |
| queued | Why You Sabotage Things That Are Going Well | `why-you-sabotage-good-things` | why do I self sabotage when things go well | Self-doubt | Self-verification: consistency beats comfort. Extends self-doubt-before-you-grow. |
| queued | How to Sit With Uncertainty Without Filling It | `how-to-sit-with-uncertainty` | how to cope with uncertainty | Letting go | The urge to fill uncertainty is the feeling, not the situation. Link the letting-go post. |

## Week 10

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| queued | Confidence vs Arrogance: Where the Line Actually Is | `confidence-vs-arrogance` | confidence vs arrogance difference | Self-belief | Fear of arrogance is a common brake on confidence. Link the self-belief pillar and what-is-self-belief. |
| queued | Can You Build Confidence Without Changing Your Personality? | `confidence-without-changing-personality` | can you be confident and introverted | Self-belief | You are not becoming someone else. Link the self-belief pillar. |
| queued | How to Be Confident When You Are the Quietest in the Room | `confident-when-quiet` | how to be confident as a quiet person | Self-belief | Volume is not confidence. Link the self-belief pillar and the work pillar. |
| queued | Does Confidence Come Before or After Action? | `confidence-before-or-after-action` | does confidence come before or after action | Self-belief | The order most advice gets backwards. Link how-to-build-self-belief. |

## Week 11

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| queued | How to Talk to Yourself When You Have Messed Up | `how-to-talk-to-yourself-after-a-mistake` | how to stop beating yourself up | Self-doubt | Not affirmations. Feel it, check the story, then act. Link the letting-go post. |
| queued | Why Just Be Positive Does Not Work | `why-just-be-positive-does-not-work` | why positive thinking doesn't work | Letting go | A direct congruence trap post. Suppression wearing a smile. Link the letting-go post and why-not-good-enough-is-a-false-reality. |
| queued | What to Do When Meditation Feels Pointless | `when-meditation-feels-pointless` | meditation feels like a waste of time | Letting go | Sits between the two existing meditation posts, aimed at the flat stretch. Link both. |
| queued | How to Notice a Feeling Before It Runs Your Day | `notice-a-feeling-before-it-runs-your-day` | how to catch emotions early | Letting go | The checklist applied earlier in the chain. Link the mental state checklist. |

## Week 12

| Status | Working title | Slug | Primary keyword | Cluster | Angle and must-links |
| --- | --- | --- | --- | --- | --- |
| queued | How to Make Big Life Decisions Without a Five Year Plan | `big-decisions-without-a-five-year-plan` | how to make big life decisions | Overthinking | The travelling decision as the worked example. Link the overthinking pillar and losing-your-sense-of-self. |
| queued | What Changes First When Self-Belief Starts Growing | `what-changes-first-with-self-belief` | signs your confidence is growing | Self-belief | Honest about how unremarkable the early signs are. Link how-to-build-self-belief. |
| queued | How to Support Someone Who Does Not Believe in Themselves | `supporting-someone-with-low-self-belief` | how to help someone with low self esteem | Relationships | Includes the limits of helping, and when to point at real support. Link the self-belief pillar. |
| queued | What I Would Tell Myself at the Start of the Six Stuck Years | `what-i-would-tell-myself` | advice to my younger self stuck in life | Purpose | Story-led, straight from the story bank, no new facts invented. Link 3-books and feeling-stuck-in-life. |

---

## Refilling the queue

When this runs low, do fresh research rather than guessing:

1. List every live post, so nothing gets written twice.
2. Search the clusters above for questions that have real demand and no coverage here. Real
   demand means people actually search the phrase. Check it in Search Console data, Google
   autocomplete and People Also Ask. A clever angle on a phrase nobody types gets indexed and
   then gets nothing, which is exactly what happened with most of September.
3. Prefer topics where the personal angle is available. That is the whole differentiator.
4. Add weeks to the bottom of this file in the same format.

Both rounds of the original research are in `keyword-research-report.html` and
`keyword-research-report-expansion.html`. Every recommendation in them has been published,
so they are history now, not a backlog.
