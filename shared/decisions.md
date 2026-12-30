# Decisions

What was decided and why. Change one by editing it here, with the date and the reason.

## The way of working: all of pstack, December 2026
The first version of this template had six stages with an approval after each, ten roles, and nine skills picked from pstack. It was replaced to try pstack as a whole: its router chooses the way of working for each task, and its principles, reviews and checks come with it. The [version before](https://github.com/JiSean14/My-Project-Template/tree/f9b658f) can still be read.

What that costs: fewer fixed moments where the owner approves, fewer documents, and more agents, which use more of the allowance. The owner rules in [AGENTS.md](../AGENTS.md) keep the approvals that matter most.

## Three documents on top of pstack
pstack has nothing that describes the product as a whole. The brief, the design and the architecture come from the first version's stages, without the stages. Build notes and test reports were left out: in an earlier project the build note grew longer than the design, and pstack's pull requests hold the same.

## pstack is copied into the repository
[pstack.txt](../.claude/pstack.txt) says which version, and what belongs to it. It is the one Cursor makes for Claude Code, MIT, with its license in `.claude/LICENSE`. Nothing is edited. Only `skills/statechart/scripts/test` is left out: over 400 files that test pstack itself.

Two smaller ways were tried in new cloud chats, and neither loaded: naming the plugin in `.claude/settings.json`, and keeping it as one plugin folder. As ordinary skills it needs no download and no permission. It changes only when someone runs [update-pstack.sh](../setup/update-pstack.sh).

## Looked at and left out
- `deanpeters/Product-Manager-Skills`: its license forbids commercial use.
- `gdroz3r/mobile-security-review`: no license.
- `dpearson2699/swift-ios-skills`: its license is not an open one.
- gstack: installs into the home folder, which a cloud chat forgets, and has a router of its own.

## This project

**A web app, not a store app, December 2026.** It installs from the browser, on a phone too. So the template's phone app kit and its two touch and animation skills were taken out.

**A daily diary for each project feeds the handover, December 2026.** The owner found separate forms for projects and notes too hard to fill in, and one empty box too vague. So each project asks the same few questions every day, can be skipped with a button, and offers yesterday's answers to copy. New ideas and decisions are two separate daily questions, because an idea is still being explored and a decision is made. A second page shows each idea that is still open, to skip or update, until it is accepted or rejected and becomes a decision. The owner fills this in, or the colleague who takes over while the owner is away. Home Base sorts the answers and updates what the team already knows. This needs AI, which was left out at first. Files stay in SharePoint as links.

**Medium thinking, December 2026.** The owner chose it over large to use less of the allowance. [pstack-models.md](../.claude/rules/pstack-models.md) holds it, and `/setup-pstack` changes it.
