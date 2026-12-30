# Product brief

What is being built, for whom, and what is left out. One page. **Draft: waits for the owner's approval.**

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

A handover written in the last week comes too late, and an Excel file does not show what it leaves out. So Home Base collects a little all the time, and shows what is still missing while the person can still be asked.

## The smallest useful version

For one team of 2 to 5 people. It does one thing well: the handover.

1. **Projects.** Each has a name, a description, an owner, key milestones, a current status, a next step, action items and links to files. An update should take about a minute.
2. **Notes.** Three kinds: how something is done, a decision and its reason, and a person to contact. Each note has a short form of its own.
3. **Files stay in SharePoint.** Home Base keeps the link and a line that says what the file is for.
4. **Search** finds projects, notes, file links and people in one place.
5. **Handover.** Choose who is leaving or away, from when, and who takes over. Home Base puts that person's projects, notes and links on one page. It lists what is missing as questions to ask.
6. **Sudden absence.** Anyone on the team can start a handover for a colleague, because it uses what is already there.
7. **Who sees what.** The team sees everything, except drafts that a person has not shared yet.

## Left out for now

| Left out | Why |
|---|---|
| Import from Excel | A small team can type in its projects once |
| Uploading files | There would be two versions, and company files outside SharePoint |
| AI that writes or answers | It costs money for each use and sends work text to another company |
| Several teams, or projects only some people may see | Not needed for 2 to 5 people |
| Email and phone notifications | Reminders appear on the Home page first |
| Chat, comments, time tracking and task boards | They do not make a handover better |

## How we will know it works

- **A real handover works without the old Excel file.** The person who takes over finds what they need in the first two weeks, and we count the questions they still had to ask.
- **It stays up to date.** After a month, most open projects were updated in the last 14 days.

## Open questions

- **May the team's work information be kept outside the company's own systems, and on which accounts?** The company has not been asked yet. Until it says yes, only made-up information goes in. A no could change how Home Base is built.
- **How do people sign in?** With the company's Microsoft account, or with an invitation by email. The first needs the company's IT team.
- **What happens to private drafts when someone leaves for good?** In this draft the handover shows how many there are, and only their writer can open or share them.
- Is the name free? Check the web and a trademark register by hand.
