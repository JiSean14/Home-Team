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
| [Home](pictures/1-home.png), also [dark](pictures/7-home-dark.png) | What needs you today | Menu |
| Projects | All projects with owner and status | Menu |
| [Project](pictures/3-project.png) | Everything about one project | Projects, Home, search, a handover |
| Update | A short project update | Home, Project |
| Knowledge | All notes, by kind | Menu |
| [Search results](pictures/5-knowledge.png) | Finding anything | The search field |
| [Write a note](pictures/4-note.png) | Adding or changing a note | The black button on every page |
| Handovers | Current, coming and past handovers, and starting one | Menu |
| [Handover](pictures/2-handover.png) | Taking over someone's work | Handovers, Home |
| Team | Who is on the team, who is away, and inviting people | Menu |

[Three phone screens](pictures/6-phones.png) show Home, Update and Handover. On a phone the menu is at the bottom.

## Main flow

1. A person adds their projects, and writes notes as they work.
2. Home shows them each project that has had no update for 14 days. They update it.
3. Someone will be away. They, or a colleague, start a handover with the dates and the person who takes over.
4. The handover shows what is missing. The person who is leaving fills it in, or answers the questions.
5. On the first day away, the colleague who takes over becomes the owner of the projects.
6. When the person comes back, Home Base asks whether they take their projects back.

## Rules that hold everywhere

- **Who sees what.** Everyone on the team can read and change everything that is shared. A draft can be seen only by its writer, also in search. A handover shows only how many drafts there are.
- **Status** is On track, At risk, Stuck or Done. It is always a word, never only a color.
- **Deleting** asks first. Deleted projects and notes can be brought back for 30 days.
- **Someone who leaves** can no longer sign in. Their shared notes stay, with their name.
- **Without a connection** nothing is saved. The page says so and keeps the typed text.
- **Two people change the same thing.** The second one sees that it changed and chooses. Nothing is overwritten silently.

## Each screen

Every list shows its real layout while it loads. A failed load says so and has a **Try again** button.

**Home.** Shows your projects, the next handover, new notes and the team. The project that needs an update has the strong button. When empty, it asks you to add your first project.

**Project.** Shows where it stands, the next step, what is stuck, notes, owner, milestones, action items and file links. **Update** opens the short form.

**Update.** Asks for the status, what is stuck, the next step with a date, and any milestone that was reached. The last answers are filled in already. **What is stuck?** appears only for At risk and Stuck.

**Write a note.** You first choose the kind, and the form changes with it. How it is done asks for steps and what usually goes wrong. Decision asks what, when and why. Person asks who, how to reach them and for what. A new note goes to the team unless you choose a draft.

**Search results.** Buttons above the list narrow it to one kind. When nothing is found, it offers to write a note.

**Handover.** Each project has four parts: status, how it is done, decisions, and people.

- Status is ready when it has a next step and was updated in the last 14 days.
- Each other part is ready when it has one shared note, or when someone marked it "Nothing to add".
- The ring counts ready parts. Each missing part becomes a question under **Ask while ... is here**.
- **First two weeks** lists the dated next steps and action items in the 14 days after the handover starts.
- **Remind** puts the missing parts on that person's Home page. It sends no email.

## Acceptance checks

1. Someone who is not on the team cannot open any page or read any information.
2. A person adds a project with all its fields, and a colleague sees it.
3. A project without an update for 14 days appears on its owner's Home page as needing one.
4. An update can be saved on a phone in about a minute.
5. Each kind of note can be written, shared, found through search and opened.
6. A draft is not visible to a colleague in any list, search result or handover.
7. A file link shows its description and opens the file in SharePoint.
8. A handover shows all projects and shared notes of the person, and the right number of missing parts.
9. Adding a missing note takes its question off the handover.
10. A colleague can start a handover for someone who is suddenly away.
11. On the first day away, the projects change owner.
12. All pages work in light and dark, on an Android phone, an iPhone and a Windows laptop, and with the largest text.
13. When the connection drops while someone types, their text is still there.
