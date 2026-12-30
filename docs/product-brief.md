# Product brief

What is being built, for whom, and what is left out. One page.

- **Name:** Home Base
- **What it does:** A second brain for a team. It holds what each member knows and the projects they are running, and gives key information and project status when someone leaves or is away for long.
- **Who it is for, and what they use today:** The owner's own product team at work. Today they keep information in SharePoint folders, and track and hand over projects in Excel files.
- **Kind of product:** A web app, used in a browser on a computer and installable on a phone from the browser, like Excalidraw. Not a store app.
- **Business model:** None. It is an internal tool.
- **Accounts, server, sync:** Yes, accounts and a server, so that it works from any device.
- **Look:** Light, soft and friendly, from a picture the owner chose. [design.md](design.md) describes it. The owner did not like the look of Linear, Notion, Slite, Guru or Sensay.
- **Where it is run from, and the first countries:** Malaysia. It must be reachable at any time, from any device.
- **Accounts that exist already:** GitHub, Vercel and Expo.
- **Devices to test on:** An Android phone, an iPhone and a Windows laptop.
- **Permanent IDs and web address:** Not chosen yet. Ask the owner. Nothing can be released without them.

## The problem

When someone on the team leaves or is away for long, two things hurt. What they knew was only in their head, and the files they used are hard to find in SharePoint. We know this from the owner. No other team member has been asked yet.

A handover written in the last week comes too late, and a long form does not get filled in. So Home Base asks a few guiding questions about each project at the end of the work day, like a diary, and builds the team's knowledge from the answers.

## The smallest useful version

For one team of 2 to 5 people. The diary fills it, and the handover is what it is for.

1. **Diary.** Each project has its own entry every day. Its owner answers it or presses **Skip**. While the owner is away, the colleague who takes over does. The questions are:
   - Any progress today? If yes, what is the progress?
   - What are the next action items?
   - What are our blockers today?
   - Any new ideas today, and why are they worth exploring?
   - Any decisions made today, why, and how?

   A second page then shows each idea that is still open. You update it or press **Skip**.

   Every written answer can start as a copy of yesterday's, so that a small change takes a few words.
2. **Ideas.** An idea is something the team explores. It comes back on the second page every day, with its last news, until it is accepted or rejected.
3. **Decisions.** A decision is a choice that was made. It says why, and how it was decided. It comes from an idea that was accepted or rejected, or is written directly on the day it was made. Each project lists its open ideas and its decisions separately.
4. **Sorting.** AI turns the answers into structured knowledge: project status, action items, blockers, ideas and how something is done. It never closes an idea. Only a person does.
5. **Comparing.** It compares them with what the team already knows, and proposes what to add, change or remove. The writer sees the list and saves it with one tap.
6. **One small question.** After the last project, at most one short question fills a gap that the daily questions do not cover, such as how something is done or whom to contact. It can be skipped.
7. **Knowledge that grows.** Each note and project shows which days it came from. Every older version can be brought back.
8. **Handover.** Choose who is leaving or away, from when, and who takes over. Home Base puts that person's projects, notes and links on one page, with what is missing as questions. Anyone on the team can start one, also when a colleague is suddenly away.
9. **Search** finds projects, notes, file links and people in one place.
10. **Files stay in SharePoint.** Home Base keeps the link and a line that says what the file is for.
11. **Who sees what.** The diary is private to its writer. What the writer saves from it is for the whole team.

## Left out for now

| Left out | Why |
|---|---|
| Separate forms for notes and contacts | The diary and its small question fill them. A page can still be corrected by hand |
| Asking the AI questions about the knowledge | Search comes first |
| Import from Excel | The diary builds the knowledge up, and a small team can name its projects once |
| Uploading files | There would be two versions, and company files outside SharePoint |
| Several teams, or projects only some people may see | Not needed for 2 to 5 people |
| Email and phone notifications | See the open question about the daily reminder |
| Chat, comments, time tracking and task boards | They do not make a handover better |

## How we will know it works

- **People keep writing.** After a month, each person finishes the diary on most work days. It takes about a minute for each project they answer. Few projects are skipped every day.
- **Ideas get closed.** Most ideas are accepted or rejected within a month, and each closed one says why and how.
- **The sorting is right.** Writers leave out or correct fewer than 1 in 10 proposed changes.
- **A real handover works without the old Excel file.** We count the questions the person who takes over still had to ask.

## Open questions

- **May the team's work information be kept outside the company's own systems, and may diary text be sent to an AI company to be sorted?** The company has not been asked yet. Until it says yes, only made-up information goes in. A no to the AI part would take away the heart of this version.
- **Which AI model, and what may it cost each month?** For 5 people the estimate is under $1 with Claude Haiku, about $9 with Sonnet and about $17 with Opus. Haiku is tried first. The [trial](../shared/trial-plan.md) shows how good the sorting is. The owner approves any spending first.
- **How do people sign in?** With the company's Microsoft account, or with an invitation by email. The first needs the company's IT team.
- **Does a daily habit need a reminder outside Home Base,** such as an email or a phone notification at the end of the day?
- Is the name free? Check the web and a trademark register by hand.
