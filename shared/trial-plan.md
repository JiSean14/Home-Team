# Trial of the daily form

A small working copy of the diary for the owner to use for five work days, with made-up projects only. It shows whether the form is quick enough and whether AI sorts the answers well, before the real product is built. The owner approved building it on 30 December 2026.

## What the trial has

- Three made-up projects, already filled with some knowledge, open ideas and decisions.
- Page 1 and page 2 of the daily entry as in the [design](../docs/design.md), with **Skip** and **Copy yesterday**.
- Real AI sorting with Claude Haiku 5.5, the **What changes** list, and **Save all**. The test days run on Claude Sonnet 5.6 as well, to compare.
- What the owner writes about ideas and decisions is kept word for word. AI only points out a new idea that looks like a closed one, and a decision that goes against an earlier one. In the trial that shows under What changes, not while typing.
- A simple page for each project with its status, action items, blockers, ideas and decisions.
- A **Next day** button, so that several days can be tried in one sitting.
- A counter for the time each project takes and for each change left out or corrected.

Not in the trial: colleagues, sign-in, filling in for someone, handover, search, notes, the small question, reminders, SharePoint links and bringing back older versions.

## Where it runs

A private page in the owner's Claude account, opened from a link on a phone or a computer. Only the owner can open it, unless the owner shares it. It keeps its data between visits. It needs no hosting, new account, key or web address.

The page is for the trial only and is thrown away afterwards. The sorting instructions, their test days and what was learned carry over to the real product.

## What it costs

**The trial: no separate bill.** The sorting uses the allowance of the owner's Claude plan, the same one the chats use. If the allowance runs out, sorting waits until it is back. If the page cannot ask the AI on the owner's plan, work stops and the owner is asked before anything is paid for.

**The real product: an estimate, in US dollars before tax.** Prices were read on 30 December 2026 on [Anthropic's price page](https://platform.claude.com/docs/en/about-claude/pricing).

| AI model | One person, one day | 2 people, one month | 5 people, one month | 5 people, heavy use |
|---|---|---|---|---|
| Claude Opus 5.6, the strongest of the three | $0.16 | $7 | $17 | $48 |
| Claude Sonnet 5.6, the middle one | $0.08 | $3 | $9 | $24 |
| Claude Haiku 5.5, the smallest | under $0.01 | $0.17 | $0.43 | $1.20 |

How it was worked out. A token is a piece of a word, and AI is paid by the token.

| | Normal | Heavy |
|---|---|---|
| Projects answered by each person each day | 3 | 6 |
| Read each day: instructions, existing knowledge and answers | 12,400 tokens | 40,300 tokens |
| Written each day, thinking included | 4,000 tokens | 10,000 tokens |
| Work days in a month | 22 | 22 |
| Added for repeats | 20% | 20% |

These amounts are guesses until real use is measured. Thinking is the least certain one. The page used for the trial may not report tokens, so the first real measurement may come with the real product.

- **Haiku first.** If it misses the target on the 20 test days, Sonnet is used if it passes. The owner decides.
- **Paying for it.** Credits are bought in advance, at least $5. With automatic top-up off, sorting stops when they are used up, so there is no surprise bill. The Claude Max, Ultra and Team plans include [monthly credits](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers) that would cover this estimate. Pro does not.
- **If the company says no to an outside AI company,** the same test days can judge an open source model that runs inside the company.
- **Hosting is extra.** Vercel's free plan is for [personal, non-commercial use](https://vercel.com/docs/plans/hobby), so a team's work tool probably needs its Pro plan, from $20 a month. The database is not priced yet. Both are chosen with the real product.

## Steps

One after the other, on one branch. Each needs the one before it. Only files in `trial/` change. Nothing goes into `main` without the owner's approval. Tests run with `node --test trial/logic.test.mjs`. The open box in T2 needs the owner to sort and save one day on the page.

### T1. The daily form

- [x] Depends on: nothing
- [x] Files: `trial/index.html`, `trial/logic.js`, `trial/logic.test.mjs`
- [x] Change: both pages, Skip, Copy yesterday, Next day, the time counter, and data that stays
- [x] Result: the owner can fill in several days, and an open idea returns each day until it is closed
- [x] Unit: the rules in acceptance checks 2, 17, 18, 20, 21, 22, 23 and 25 of the design
- [x] Live: in a browser at phone and computer size, go through three days, close one idea, reload, and find everything still there
- [x] Perf: the step from one project to the next takes under 0.2 seconds

### T2. Sorting and what changes

- [x] Depends on: T1
- [x] Files: the same, and `trial/sorting.js` with the AI instructions
- [x] Change: sorting, comparing, What changes, Leave out, correcting, Save all, and the project pages
- [x] Result: the day's answers become proposed changes, and only saved ones reach the project page
- [x] Unit: an answer from the AI in the wrong form is refused, and acceptance checks 5, 16 and 24
- [ ] Live: on the private page, the owner taps once to allow the AI. One full day is sorted and saved. With the AI switched off, the text is still there and **Try again** works
- [x] Perf: sorting a day takes under 30 seconds, and the page shows that it is working

### T3. Is the sorting right?

- [x] Depends on: T2
- [x] Files: `trial/days.json`, `trial/sorting.js`
- [x] Change: 20 made-up days, each with the changes a careful person would make, written before the AI sees them. They include contradictions, an old blocker that is over, an empty field, an idea like a rejected one, and a day with nothing worth keeping
- [x] Result: one tap on **Run the test days** shows how many changes were right, wrong, missed or invented
- [x] Unit: the counting is right on a day with known mistakes
- [x] Live: all 20 days run on the private page. Fewer than 1 in 10 changes are wrong or missed, and none is invented
- [x] Perf: the time for each day is written down

Haiku 5.5 on 30 December 2026: 29 of 29 expected changes right, none wrong, missed or invented. A day took 3 seconds on average and 8 at most. This was one run of days written by Claude, so real answers may do worse. Reading every reply also showed two weak spots that the score does not count:

- "Call the supplier about the test cards" stayed in the list after the cards had arrived, on two days.
- "A check takes two days" took the question off the list, but the answer itself was not kept, on two days.

### T4. Five days of use

- [ ] Depends on: T3
- [ ] The owner fills in the diary for five work days, on a phone at least twice

## What decides whether to go on

| Question | Go on when | Otherwise |
|---|---|---|
| Is it quick? | Half of the answered projects take a minute or less | Take out or join questions |
| Is the sorting right? | The owner leaves out or corrects fewer than 1 in 10 changes | Improve the instructions and repeat T3 |
| Would you keep doing it? | The owner would still fill it in next month | Change the form before building more |

The trial cannot show whether colleagues keep the habit, or whether a real handover works. The company's answer about its information is still needed before real work goes in.
