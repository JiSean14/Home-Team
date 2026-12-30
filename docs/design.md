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
| [Home](pictures/4-home.png), also [dark](pictures/9-home-dark.png) | Today's diary box, and what is going on | Menu |
| Diary, on a [phone](pictures/1-diary-phone.png) and a [computer](pictures/2-diary.png) | Writing the day, checking what changes, and earlier days | Menu, Home |
| Projects | All projects with owner and status | Menu |
| [Project](pictures/6-project.png) | Everything about one project | Projects, Home, search, a handover |
| Knowledge | All notes, by kind | Menu |
| [Note](pictures/3-note.png) | One piece of knowledge and how it grew | Knowledge, search, a project |
| [Search results](pictures/7-knowledge.png) | Finding anything | The search field |
| Handovers | Current, coming and past handovers, and starting one | Menu |
| [Handover](pictures/5-handover.png) | Taking over someone's work | Handovers, Home |
| Team | Who is on the team, who is away, and inviting people | Menu. On a phone, the picture on Home |

[Two more phone screens](pictures/8-phones.png) show Home and Handover. On a phone the menu is at the bottom.

## Main flow

1. At the end of the day a person writes a few rough points and presses **Done for today**.
2. Home Base sorts them, compares them with what is there, and shows what it would add, change or remove.
3. The person leaves out what is wrong and saves the rest with one tap.
4. Home Base may ask one small question. Answering takes a few words, and **Skip** is always there.
5. Someone will be away. They, or a colleague, start a handover with the dates and the person who takes over.
6. The missing parts become the small questions in that person's diary, until they leave.
7. On the first day away, the colleague who takes over becomes the owner of the projects.
8. When the person comes back, Home Base asks whether they take their projects back.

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

**Home.** Opens with the diary box. Below it are your projects, the next handover, new notes and the team. After you save, the box shows that today is done, and you can still add more.

**Diary, writing.** One box and one button. There are no fields to choose from. A missed day is not shown as a failure, and an entry can be for an earlier day.

**Diary, what changes.** Each change says Added, Changed or Removed, where it belongs, and the old and the new text. **Leave out** drops one change. Tapping the new text corrects it. When nothing is worth keeping, it says so, and the day is still saved in the diary. When sorting fails, the text is kept and **Try again** appears.

**Diary, one small question.** Chosen in this order: a gap in a coming handover, something today's text left open, a project not mentioned for 14 days.

**Note.** Three kinds: how it is done, a decision, or a person. The right side shows each change with its date and writer. It never shows the diary text itself.

**Project.** Shows where it stands, the next step, what is stuck, notes, owner, milestones, action items and file links. **Edit** corrects any of it by hand. A new project needs only a name, and the diary can start one as well.

**Search results.** Buttons above the list narrow it to one kind.

**Handover.** Each project has four parts: status, how it is done, decisions, and people.

- Status is ready when it has a next step and changed in the last 14 days.
- Each other part is ready when it has one note, or when someone marked it "Nothing to add".
- The ring counts ready parts. Each missing part becomes a question under **Ask while ... is here**.
- **Ask in ...'s diary** puts those questions first in that person's diary. It sends no email.
- **First two weeks** lists the dated next steps and action items in the 14 days after the handover starts.

## Acceptance checks

1. Someone who is not on the team cannot open any page or read any information.
2. A person writes three rough points on a phone and saves the result in under two minutes, without choosing a project or a category.
3. Points about an existing project change that project. They do not make a second one.
4. When new text contradicts existing knowledge, the old text is proposed as changed or removed, and both versions are shown.
5. Nothing appears for colleagues before the writer saves, and a change that was left out never appears.
6. No proposed change holds a fact that is in neither the diary text nor the existing knowledge.
7. An older version of a note and a removed piece of knowledge can be brought back.
8. A diary is not visible to a colleague in any list, search result, note or handover.
9. At most one question is asked each day, and it can be skipped.
10. A handover shows all projects and notes of the person, and the right number of missing parts.
11. Answering a question in the diary takes it off the handover.
12. A colleague can start a handover for someone who is suddenly away.
13. On the first day away, the projects change owner.
14. A file link shows its description and opens the file in SharePoint.
15. All pages work in light and dark, on an Android phone, an iPhone and a Windows laptop, and with the largest text.
16. When the connection or the sorting fails, the typed text is still there.
