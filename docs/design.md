# Design

What each screen does and how it looks today. If the product differs from this page, one of the two is wrong: ask the owner which.

## How it looks

Taken from a dashboard picture the owner chose. It is someone else's design, so it guides the feel and is not copied or kept here. The pictures below are drawn from that feel. **Draft: they wait for the owner's approval.**

- **Feel:** calm, roomy and friendly. A greeting by name opens the first page.
- **Colors:** white cards on a very pale lavender page. One strong violet-blue for the menu, main buttons and whatever is selected. Near-black for text and the most important button. Green and red only for status. Light and dark versions.
- **Shape:** large rounded corners, soft shadows, almost no lines.
- **Type:** Figtree, a rounded, geometric sans serif with an open license. Large, bold greeting, small gray details.
- **Layout on a computer:** a slim violet menu with icons on the left, search at the top, and cards of different sizes in a grid.
- **Progress:** thin bars and rings with the percentage beside them, and small colored labels.
- **Pictures:** a few simple line drawings with violet accents.

Different from the picture: small gray text must be dark enough to read, every menu icon needs a name, and phones need a layout of their own.

## Screens

People and projects in the pictures are made up. [index.html](pictures/index.html) holds all of them and can be changed.

| Screen | For | Reached from |
|---|---|---|
| Sign in | Letting only the team in | Opening Home Base |
| [Home](pictures/7-home.png), also [dark](pictures/12-home-dark.png) | Which projects wait for today's answers, and what is going on | Menu |
| Diary, on a [phone](pictures/1-diary-phone.png) and a computer ([page 1](pictures/2-entry.png), [page 2](pictures/3-open-ideas.png)) | One entry for each project, and earlier days | Menu, Home |
| [What changes](pictures/5-diary.png) | Checking what the answers change for the team | The end of the diary |
| Projects | All projects with owner and status | Menu |
| [Project](pictures/10-project.png) | Everything about one project | Projects, Home, search, a handover |
| [Ideas and decisions](pictures/4-ideas.png) | The ideas of one project: open, accepted and rejected | The second tab of a project |
| Knowledge | All notes, by kind | Menu |
| [Note](pictures/8-note.png) | One piece of knowledge and how it grew | Knowledge, search, a project |
| [Search results](pictures/11-knowledge.png) | Finding anything | The search field |
| Handovers | Current, coming and past handovers, and starting one | Menu |
| [Handover](pictures/9-handover.png) | Taking over someone's work | Handovers, Home |
| Team | Who is on the team, who is away, and inviting people | Menu. On a phone, the picture on Home |

[Three more phone screens](pictures/6-phones.png) show What changes, the small question and Handover. On a phone the menu is at the bottom.

## Main flow

1. At the end of the day a person opens the diary. It lists the projects they own.
2. For each project they answer the questions or press **Skip**. The day is done when no project is left.
3. Home Base sorts the answers of all projects, compares them with what is there, and shows once what it would add, change or remove.
4. The person leaves out what is wrong and saves the rest with one tap.
5. Home Base may ask one small question. Answering takes a few words, and **Skip** is always there.
6. Someone will be away. They, or a colleague, start a handover with the dates and the person who takes over.
7. The missing parts become the small questions in that person's diary, until they leave.
8. On the first day away, the colleague who takes over becomes the owner of the projects.
9. When the person comes back, Home Base asks whether they take their projects back.

## Rules that hold everywhere

- **Nothing changes before the writer saves.** Unsaved changes wait in the diary and are offered again the next day.
- **Who sees what.** Colleagues cannot see a diary, also not in search or a handover. Projects and notes can be read and changed by the whole team.
- **Nothing invented.** A proposed change holds only what the writer wrote or what was there already. When the text is unclear, Home Base asks or leaves it out.
- **Colleagues' knowledge.** A change to something a colleague wrote names that colleague in the list. The colleague sees it on Home.
- **Everything can be undone.** Older versions stay, and removed knowledge can be brought back.
- **Status** is On track, At risk, Stuck or Done. It is always a word, never only a color.
- **Someone who leaves** can no longer sign in. Their projects and notes stay, with their name. Their diary is deleted 30 days later.
- **Without a connection** the typed text is kept on the device, and the page says so.
- **Two people change the same thing.** The second one sees both versions and chooses.

## Each screen

Every list shows its real layout while it loads. A failed load says so and has a **Try again** button.

**Home.** Opens with today's diary: each of your projects with its status, **Skip** and **Answer**. Beside and below it are the next handover, new notes and the team.

**Diary, today.** Lists your projects as waiting, answered or skipped, and counts how many are done. A project is skipped only when you press **Skip**. A skip can be undone the same day and changes nothing in the knowledge. Projects left open yesterday are marked as not answered and do not pile up.

**Diary, one project.** Page 1 asks the questions in this order:

| Question | Answer | Shown |
|---|---|---|
| Any progress today? | Yes or No | Always. It must be answered |
| What is the progress? | Text | After Yes |
| What are the next action items? | Text | Always |
| What are our blockers today? | Text | Always |
| Any new ideas or decisions today? | Yes or No, then what and why | Always. It must be answered |

- An empty field shows yesterday's answer in gray, so that you see what a copy would bring. Gray text is not saved.
- **Copy yesterday** puts yesterday's answer into the field, ready to edit. It adds to text that is already there and never replaces it. **Undo copy** takes it out.
- When yesterday was skipped, the button offers the last answer and names its day, such as **Copy Fri 1 Jan**. Without an earlier answer there is no button.
- A field left empty does not remove anything by itself. An old blocker is proposed as removed only when an answer shows that it is over.
- **Next** opens page 2 when the project has open ideas. After that, **Save and next** opens the next waiting project. On the last one it is **Save and finish**. Half-written answers are kept.

**Diary, new ideas and decisions.** This is the last question on page 1. After Yes it asks:

- **What is the idea or decision?** A short name.
- **Why?** For an idea, what led to it. For a decision, the reason.
- **Keep open**, **Accept** or **Reject.** Keep open is chosen already. A decision that was made today is accepted or rejected at once, and then **How was it decided?** appears as well.
- **Add another** adds one more. These fields have no **Copy yesterday**, because an idea from yesterday is already on page 2.
- When a new idea looks like one that was closed before, Home Base shows the old decision and its reason. The person can open that one again or go on.

**Diary, open ideas.** Page 2 has one card for each open idea from an earlier day, with its name, the day it started and its last news. Without open ideas there is no page 2.

- Each card has **Skip** and **Update**. The entry can be saved when every card is skipped or updated. A skipped idea stays open and comes back in the next entry.
- **Update** asks **What is new today?**, with **Copy yesterday**, and then **Keep open**, **Accept** or **Reject**.
- **Accept** and **Reject** open two more questions, and both must be answered. **Why?** is text. **How was it decided?** offers Tried it out, Team agreed, Numbers and Someone decided. More than one can be chosen, and there is room for details.
- Skipping the whole project on page 1 skips its ideas too.

**Diary, what changes.** The changes from all projects are in one list. Each says Added, Changed or Removed, where it belongs, and the old and the new text. **Leave out** drops one change. Tapping the new text corrects it. When nothing is worth keeping, it says so, and the day is still saved in the diary. When sorting fails, the text is kept and **Try again** appears.

**Diary, one small question.** Chosen in this order: a gap in a coming handover, something today's answers left open, an idea without news for 14 days, a project skipped for 14 days in a row.

**Note.** Two kinds: how it is done, or a person. A decision is a closed idea and has the page above. The right side shows each change with its date and writer. It never shows the diary text itself.

**Project.** Shows where it stands, the next action item, blockers, decisions, notes, owner, milestones, action items and file links. **Edit** corrects any of it by hand. A new project needs only a name. It is in its owner's diary from that day.

**Ideas and decisions.** Lists the open, accepted and rejected ideas of a project, newest first. Each opens with why and how it was decided, by whom and when, and the news of every day before that. The news of an idea is shared with the team once its writer saves it, like everything else under What changes. **Open it again** puts a closed idea back in the diary and keeps the old decision in its history. New ideas are written in the diary only.

**Search results.** Buttons above the list narrow it to one kind.

**Handover.** Each project has four parts: status, how it is done, decisions, and people.

- Status is ready when it has a next action item and changed in the last 14 days.
- Decisions is ready when the project has at least one closed idea. The open ideas are listed on the handover, and the person who takes over finds them in their own diary from the first day.
- Each other part is ready when it has one note. Someone can also mark any part "Nothing to add".
- The ring counts ready parts. Each missing part becomes a question under **Ask while ... is here**.
- **Ask in ...'s diary** puts those questions first in that person's diary. It sends no email.
- **First two weeks** lists the dated action items in the 14 days after the handover starts.

## Acceptance checks

1. Someone who is not on the team cannot open any page or read any information.
2. The diary shows one entry for each project the person owns. The day is not done until each one is answered or skipped with the button.
3. Points about an existing project change that project. They do not make a second one.
4. When new text contradicts existing knowledge, the old text is proposed as changed or removed, and both versions are shown.
5. Nothing appears for colleagues before the writer saves, and a change that was left out never appears.
6. No proposed change holds a fact that is in neither the diary text nor the existing knowledge.
7. An older version of a note and a removed piece of knowledge can be brought back.
8. A diary is not visible to a colleague in any list, search result, note or handover.
9. At most one small question is asked each day, after the last project, and it can be skipped.
10. A handover shows all projects and notes of the person, and the right number of missing parts.
11. Answering a question in the diary takes it off the handover.
12. A colleague can start a handover for someone who is suddenly away.
13. On the first day away, the projects change owner.
14. A file link shows its description and opens the file in SharePoint.
15. All pages work in light and dark, on an Android phone, an iPhone and a Windows laptop, and with the largest text.
16. When the connection or the sorting fails, the typed text is still there.
17. Every written answer can be copied from the last one with one tap and edited. A copy never replaces text that was typed.
18. After No to "Any progress today?", the question about the progress is gone and the entry can be saved at once.
19. One project can be answered on a phone in about a minute.
20. A new idea is on page 2 of the next day's entry, and every day after that, until it is accepted or rejected.
21. An idea cannot be closed without saying why and how it was decided. It is then listed under Accepted or Rejected with all its earlier news.
22. A closed idea is gone from the next day's entry. After **Open it again** it is back.
23. Every open idea must be skipped or updated before the entry can be saved. Skipping an idea or the whole project leaves it open.
24. AI never accepts, rejects or renames an idea by itself.
25. A decision made today can be written and closed on page 1. It is then listed under Accepted or Rejected, and is not on page 2 tomorrow.
