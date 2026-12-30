// The rules of the daily form. Pure: no page, no clock, no storage.

export const STATUSES = ['On track', 'At risk', 'Stuck', 'Done'];
export const HOW = ['Tried it out', 'Team agreed', 'Numbers', 'Someone decided'];
export const Q = {
  progress: 'Any progress today?',
  progressText: 'What is the progress?',
  actions: 'What are the next action items?',
  blockers: 'What are our blockers today?',
  hasIdeas: 'Any new ideas today?',
  ideaName: 'What is the idea?',
  ideaWhy: 'Why is it worth exploring?',
  hasDecisions: 'Any decisions made today?',
  decisionName: 'What was decided?',
  why: 'Why?',
  how: 'How was it decided?',
  news: 'What is new today?',
};

// ---------- days ----------

const WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const utc = (day) => new Date(`${day}T00:00:00Z`);

export const localDay = (d) =>
  [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
export function addDays(day, n) {
  const d = utc(day);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
export const daysBetween = (from, to) => Math.round((utc(to) - utc(from)) / 864e5);
export const isWeekend = (day) => [0, 6].includes(utc(day).getUTCDay());
function step(day, n) {
  let d = addDays(day, n);
  while (isWeekend(d)) d = addDays(d, n);
  return d;
}
export const nextWorkDay = (day) => step(day, 1);
export const lastWorkDay = (day) => step(day, -1);
export const firstDay = (today) => (isWeekend(today) ? nextWorkDay(today) : today);
export const longDay = (day) => `${WEEK[utc(day).getUTCDay()]} ${dateOf(day)}`;
export const dateOf = (day) => `${utc(day).getUTCDate()} ${MONTH[utc(day).getUTCMonth()]}`;
export const shortDate = (day) => `${utc(day).getUTCDate()} ${MONTH[utc(day).getUTCMonth()].slice(0, 3)}`;
export const shortDay = (day) => `${WEEK[utc(day).getUTCDay()].slice(0, 3)} ${shortDate(day)}`;
/** "today", "yesterday" or "Mon 28 Dec", seen from `today`. */
export function sayDay(day, today) {
  const n = daysBetween(day, today);
  return n === 0 ? 'today' : n === 1 ? 'yesterday' : shortDay(day);
}

// ---------- one entry ----------

export const blankEntry = () => ({
  state: 'waiting', page: 1, progress: null, progressText: '', actions: '', blockers: '',
  hasIdeas: null, newIdeas: [], hasDecisions: null, newDecisions: [], open: {}, ms: 0,
});
export const blankOpen = () => ({ choice: null, news: '', outcome: null, why: '', how: [], details: '' });
export const blankDay = (day) => ({ day, entries: {}, proposal: null, updatedAt: 0 });
export const entryOf = (dayDoc, pid) => dayDoc.entries[pid] ?? blankEntry();
export const openOf = (entry, ideaId) => entry.open[ideaId] ?? blankOpen();

const withEntry = (dayDoc, pid, entry) => ({ ...dayDoc, entries: { ...dayDoc.entries, [pid]: entry } });
/** A changed answer: the entry has to be saved again, and what was sorted before no longer counts. */
export const editEntry = (dayDoc, pid, patch) =>
  ({ ...withEntry(dayDoc, pid, { ...entryOf(dayDoc, pid), state: 'waiting', ...patch }), proposal: null });
/** Things that are not answers: the page that is open and the time. */
export const noteEntry = (dayDoc, pid, patch) => withEntry(dayDoc, pid, { ...entryOf(dayDoc, pid), ...patch });
export const skipProject = (dayDoc, pid) => editEntry(dayDoc, pid, { state: 'skipped' });
export const undoSkip = (dayDoc, pid) => editEntry(dayDoc, pid, { state: 'waiting' });
export const finishEntry = (dayDoc, pid) => noteEntry(dayDoc, pid, { state: 'answered', page: 1 });

const has = (s) => s.trim() !== '';
const usedItem = (item) => has(item.name) || has(item.why) || (item.how ?? []).length > 0 || has(item.details ?? '');
/** After Yes, cards that stayed empty do not count. */
export const usedIdeas = (entry) => (entry.hasIdeas ? entry.newIdeas.filter(usedItem) : []);
export const usedDecisions = (entry) => (entry.hasDecisions ? entry.newDecisions.filter(usedItem) : []);

export function isBlank(entry) {
  return entry.progress === null && entry.hasIdeas === null && entry.hasDecisions === null
    && !has(entry.progressText) && !has(entry.actions) && !has(entry.blockers)
    && Object.values(entry.open).every((o) => o.choice === null);
}

/** Open ideas from an earlier day. An idea of today is on page 2 from tomorrow. */
export const visibleIdeas = (project, day) => project.ideas.filter((i) => i.since < day);

/** What still has to be answered on page 1. `id` is the field to go to. */
export function missingPage1(entry) {
  const out = [];
  const need = (ok, id, text) => ok || out.push({ id, text });
  need(entry.progress !== null, 'progress', Q.progress);
  need(entry.hasIdeas !== null, 'hasIdeas', Q.hasIdeas);
  if (entry.hasIdeas) {
    const items = usedIdeas(entry);
    for (const i of items.length ? items : entry.newIdeas.slice(0, 1)) {
      need(has(i.name), `idea-${i.id}-name`, Q.ideaName);
      need(has(i.why), `idea-${i.id}-why`, Q.ideaWhy);
    }
  }
  need(entry.hasDecisions !== null, 'hasDecisions', Q.hasDecisions);
  if (entry.hasDecisions) {
    const items = usedDecisions(entry);
    for (const d of items.length ? items : entry.newDecisions.slice(0, 1)) {
      need(has(d.name), `dec-${d.id}-name`, Q.decisionName);
      need(has(d.why), `dec-${d.id}-why`, Q.why);
      need(d.how.length > 0 || has(d.details), `dec-${d.id}-how`, Q.how);
    }
  }
  return out;
}

/** What still has to be answered on page 2. */
export function missingPage2(entry, ideas) {
  const out = [];
  for (const idea of ideas) {
    const o = openOf(entry, idea.id);
    const need = (ok, part, text) => ok || out.push({ id: `open-${idea.id}-${part}`, text: `${idea.name}: ${text}` });
    need(o.choice !== null, 'choice', 'Skip or update?');
    if (o.choice !== 'update') continue;
    need(o.outcome !== null, 'outcome', 'Keep open, accept or reject?');
    if (o.outcome === 'open') need(has(o.news), 'news', Q.news);
    if (o.outcome === 'accept' || o.outcome === 'reject') {
      need(has(o.why), 'why', Q.why);
      need(o.how.length > 0 || has(o.details), 'how', Q.how);
    }
  }
  return out;
}
export const canLeavePage1 = (entry) => missingPage1(entry).length === 0;
export const canSave = (entry, ideas) => canLeavePage1(entry) && missingPage2(entry, ideas).length === 0;
export const ideasDone = (entry, ideas) => ideas.filter((i) => missingPage2(entry, [i]).length === 0).length;

/** The answers that count: what was typed and then hidden by No or Skip is not among them. */
export function answersOf(entry) {
  return {
    progress: entry.progress,
    progressText: entry.progress ? entry.progressText.trim() : '',
    actions: entry.actions.trim(),
    blockers: entry.blockers.trim(),
    newIdeas: usedIdeas(entry),
    newDecisions: usedDecisions(entry),
    updates: Object.entries(entry.open).filter(([, o]) => o.choice === 'update').map(([id, o]) => {
      const closed = o.outcome === 'accept' || o.outcome === 'reject';
      return { id, news: o.news.trim(), outcome: o.outcome, why: closed ? o.why.trim() : '', how: closed ? o.how : [], details: closed ? o.details.trim() : '' };
    }),
  };
}
/** Every piece of text in today's answers, one by one. */
export function answerTexts(entry) {
  const a = answersOf(entry);
  return [
    a.progressText, a.actions, a.blockers,
    ...a.newIdeas.flatMap((i) => [i.name, i.why]),
    ...a.newDecisions.flatMap((d) => [d.name, d.why, d.details ?? '']),
    ...a.updates.flatMap((u) => [u.news, u.why, u.details]),
  ].filter(has);
}

// ---------- copy ----------

/** The last written answer to one question before `day`: { day, text } or null. `days` are day docs. */
export function lastAnswer(days, pid, day, read) {
  const earlier = days.filter((d) => d.day < day).sort((a, b) => (a.day < b.day ? 1 : -1));
  for (const d of earlier) {
    const entry = d.entries[pid];
    if (entry?.state !== 'answered') continue;
    const text = read(answersOf(entry));
    if (text) return { day: d.day, text };
  }
  return null;
}
export const readField = (field) => (a) => a[field];
export const readNews = (ideaId) => (a) => a.updates.find((u) => u.id === ideaId)?.news;
export const addCopy = (text, copied) => (has(text) ? `${text.trimEnd()}\n${copied}` : copied);
/** A copy that was edited is the person's own text by now, so it can no longer be taken out. */
export const canUndoCopy = (text, copied) => text.includes(copied);
export function undoCopy(text, copied) {
  const at = text.lastIndexOf(copied);
  if (at < 0) return text;
  const before = text.slice(0, at).replace(/\n$/, '');
  return before + text.slice(at + copied.length);
}
export function lastAnsweredDay(days, pid, day) {
  return days.filter((d) => d.day < day && d.entries[pid]?.state === 'answered').map((d) => d.day).sort().at(-1) ?? null;
}

// ---------- the day ----------

export function countDay(dayDoc, projects) {
  const n = { answered: 0, skipped: 0, waiting: 0 };
  for (const p of projects) n[entryOf(dayDoc, p.id).state] += 1;
  return n;
}
export const isDayDone = (dayDoc, projects) => countDay(dayDoc, projects).waiting === 0;
export const allSkipped = (dayDoc, projects) => countDay(dayDoc, projects).skipped === projects.length;
/** The next project that waits, after `pid` and then from the start. */
export function nextWaiting(dayDoc, projects, pid) {
  const at = projects.findIndex((p) => p.id === pid);
  return [...projects.slice(at + 1), ...projects.slice(0, at + 1)]
    .find((p) => p.id !== pid && entryOf(dayDoc, p.id).state === 'waiting')?.id ?? null;
}
export const canGoToNextDay = (knowledge, dayDoc) =>
  knowledge.savedDay === knowledge.day || allSkipped(dayDoc, knowledge.projects);

const logOf = (knowledge, dayDoc) => knowledge.projects.map((p) => {
  const { state, ms } = entryOf(dayDoc, p.id);
  return { day: dayDoc.day, project: p.id, ms, state };
});
/** Closes the day and opens `to`. A day that was saved is in the log already. */
export function moveToDay(knowledge, dayDoc, to, now) {
  const log = knowledge.savedDay === knowledge.day ? knowledge.log : [...knowledge.log, ...logOf(knowledge, dayDoc)];
  return { ...knowledge, day: to, log, updatedAt: now };
}
/** Two devices wrote the same day. What this one did not touch since `base` comes from the other one. */
export function mergeDays(base, mine, theirs) {
  const answers = (doc, pid) => JSON.stringify({ ...entryOf(doc, pid), ms: 0, page: 1 });
  const mineOnly = Object.keys(mine.entries).filter((pid) => answers(mine, pid) !== answers(base ?? blankDay(mine.day), pid));
  const entries = { ...theirs.entries, ...Object.fromEntries(mineOnly.map((pid) => [pid, mine.entries[pid]])) };
  const same = [...new Set([...Object.keys(entries), ...Object.keys(mine.entries)])].every((pid) => answers({ entries }, pid) === answers(mine, pid));
  return { ...mine, entries, proposal: same ? mine.proposal : null };
}
/** On opening: `move` when the calendar is ahead and nothing waits, `waits` when unsaved answers hold it back. */
export function dayOnOpen(knowledge, dayDoc, today) {
  if (today <= knowledge.day) return 'stay';
  const nothingWaits = knowledge.savedDay === knowledge.day
    || knowledge.projects.every((p) => { const e = entryOf(dayDoc, p.id); return e.state === 'skipped' || isBlank(e); });
  if (!nothingWaits) return 'waits';
  return isWeekend(today) ? 'stay' : 'move';
}

/** Active time between two ticks. Away for a minute, or the page hidden, does not count. */
export const activeTime = ({ from, to, lastInput, visible }) =>
  (visible && to - lastInput < 60_000 ? Math.min(Math.max(to - from, 0), 2_000) : 0);

// ---------- what changes ----------

const change = (project, fields) => ({ project: project.id, by: 'form', leftOut: false, corrected: false, ...fields });
/** Ideas and decisions go from the form to the list word for word, without AI. */
export function formChanges(knowledge, entries, day) {
  const out = [];
  for (const p of knowledge.projects) {
    const entry = entries[p.id];
    if (entry?.state !== 'answered') continue;
    const a = answersOf(entry);
    for (const idea of visibleIdeas(p, day)) {
      const u = a.updates.find((x) => x.id === idea.id);
      if (!u) continue;
      if (u.outcome === 'accept' || u.outcome === 'reject') {
        out.push(change(p, { kind: 'close', op: 'change', target: idea.id, name: idea.name, old: 'Open', text: u.why, outcome: u.outcome === 'accept' ? 'accepted' : 'rejected', how: u.how, details: u.details, news: u.news }));
      } else if (u.news) {
        out.push(change(p, { kind: 'news', op: 'add', target: idea.id, name: idea.name, text: u.news }));
      }
    }
    for (const i of a.newIdeas) out.push(change(p, { kind: 'idea', op: 'add', ref: i.id, name: i.name.trim(), text: i.why.trim(), useOld: false }));
    for (const d of a.newDecisions) out.push(change(p, { kind: 'decision', op: 'add', ref: d.id, name: d.name.trim(), text: d.why.trim(), how: d.how, details: (d.details ?? '').trim(), replaces: null }));
  }
  return out;
}

/** `sorted` is what parseReply returned, or null when only the form's own changes are kept. */
export function buildProposal({ knowledge, dayDoc, sorted, model }) {
  const order = (c) => knowledge.projects.findIndex((p) => p.id === c.project);
  const form = formChanges(knowledge, dayDoc.entries, dayDoc.day).map((c) => {
    if (c.kind === 'idea') {
      const hit = sorted?.similar.find((s) => s.idea === c.ref);
      return hit ? { ...c, similar: hit.decision } : c;
    }
    if (c.kind === 'decision') {
      const hit = sorted?.against.find((s) => s.decision === c.ref);
      return hit ? { ...c, against: hit.with } : c;
    }
    return c;
  });
  const changes = [...(sorted?.changes ?? []), ...form]
    .sort((a, b) => order(a) - order(b))
    .map((c, i) => ({ id: `c${i + 1}`, ...c }));
  return { model, changes, dropped: sorted?.dropped ?? 0 };
}

const editChange = (proposal, id, patch) =>
  ({ ...proposal, changes: proposal.changes.map((c) => (c.id === id ? { ...c, ...patch(c) } : c)) });
export const setLeftOut = (proposal, id, leftOut) => editChange(proposal, id, () => ({ leftOut }));
export const setUseOld = (proposal, id, useOld) => editChange(proposal, id, () => ({ useOld }));
export const setReplaces = (proposal, id, replaces) => editChange(proposal, id, () => ({ replaces }));
/** An empty correction is no correction. Use "Leave out" to drop a change. */
export const correctChange = (proposal, id, text) => editChange(proposal, id, (c) => {
  const first = c.first ?? c.text;
  const next = text.trim() || first;
  return { first, text: next, corrected: next !== first };
});
export const keptChanges = (proposal) => proposal.changes.filter((c) => !c.leftOut);
/** Decisions that go against an earlier one still need Yes or No. */
export const openQuestions = (proposal) => keptChanges(proposal).filter((c) => c.against && c.replaces === null);

const ideaIdOf = (decision) => decision.id.split('~')[0];
/** The idea can be opened again unless it is open now or was closed once more later. */
export const canReopen = (project, decision) => decision.outcome !== 'decided'
  && !project.ideas.some((i) => i.id === ideaIdOf(decision))
  && !project.decisions.some((d) => d !== decision && ideaIdOf(d) === ideaIdOf(decision) && d.day > decision.day);

function reopenIn(project, decision, day, text) {
  const id = ideaIdOf(decision);
  let idea = project.ideas.find((i) => i.id === id);
  if (!idea) {
    const from = decision.idea ?? { why: decision.why, since: decision.day, news: [] };
    idea = { id, name: decision.name, why: from.why, since: from.since, news: [...from.news, { day, text: `Opened again. It was ${decision.outcome} on ${shortDate(decision.day)}: ${decision.why}` }] };
    project.ideas.push(idea);
  }
  if (text) idea.news.push({ day, text });
}
export function reopenIdea(knowledge, pid, decisionId, now) {
  const next = structuredClone(knowledge);
  const project = next.projects.find((p) => p.id === pid);
  const decision = project.decisions.find((d) => d.id === decisionId);
  if (!canReopen(project, decision)) return knowledge;
  reopenIn(project, decision, knowledge.day, '');
  return { ...next, updatedAt: now };
}
/** An entry that was finished before the idea came back leaves it open for the next day. */
export function skipReopened(dayDoc, pid, decision) {
  const entry = entryOf(dayDoc, pid);
  if (entry.state !== 'answered') return dayDoc;
  return noteEntry(dayDoc, pid, { open: { ...entry.open, [ideaIdOf(decision)]: { ...blankOpen(), choice: 'skip' } } });
}

const list = (project, kind) => (kind === 'action' ? project.actions : project.blockers);
const APPLY = {
  status: (p, c) => { p.status = c.text; },
  now: (p, c) => { p.now = c.text; },
  action: applyItem,
  blocker: applyItem,
  idea(p, c, day) {
    const old = c.useOld && p.decisions.find((d) => d.id === c.similar);
    if (old) reopenIn(p, old, day, c.text);
    else p.ideas.push({ id: c.ref, name: c.name, why: c.text, since: day, news: [] });
  },
  news: (p, c, day) => { p.ideas.find((i) => i.id === c.target)?.news.push({ day, text: c.text }); },
  close(p, c, day) {
    const idea = p.ideas.find((i) => i.id === c.target);
    if (!idea) return;
    p.ideas = p.ideas.filter((i) => i !== idea);
    const news = c.news ? [...idea.news, { day, text: c.news }] : idea.news;
    p.decisions.push({ id: `${idea.id}~${day}`, name: idea.name, why: c.text, how: c.how, details: c.details, day, outcome: c.outcome, idea: { why: idea.why, since: idea.since, news } });
  },
  decision(p, c, day) {
    p.decisions.push({ id: c.ref, name: c.name, why: c.text, how: c.how, details: c.details, day, outcome: 'decided' });
    const old = c.replaces && p.decisions.find((d) => d.id === c.against);
    if (old) old.replacedBy = c.ref;
  },
};
function applyItem(p, c, day) {
  const items = list(p, c.kind);
  const at = items.findIndex((i) => i.id === c.target);
  if (c.op === 'add') items.push({ id: `${day}-${c.id}`, text: c.text });
  else if (at >= 0 && c.op === 'remove') items.splice(at, 1);
  else if (at >= 0) items[at] = { ...items[at], text: c.text };
}

/** Everything that Save does, as one new knowledge doc. A second time for the same day changes nothing. */
export function applyProposal(knowledge, dayDoc, now) {
  if (knowledge.savedDay === dayDoc.day) return knowledge;
  const next = structuredClone(knowledge);
  const { changes } = structuredClone(dayDoc.proposal);
  for (const c of changes) {
    const project = next.projects.find((p) => p.id === c.project);
    if (project && !c.leftOut) APPLY[c.kind](project, c, dayDoc.day);
  }
  const ai = changes.filter((c) => c.by === 'ai');
  next.corrections.push({
    day: dayDoc.day,
    offered: ai.length,
    leftOut: ai.filter((c) => c.leftOut).length,
    corrected: ai.filter((c) => c.corrected && !c.leftOut).length,
  });
  next.log.push(...logOf(knowledge, dayDoc));
  return { ...next, savedDay: dayDoc.day, updatedAt: now };
}

// ---------- reading ----------

const HOW_SAID = { 'Tried it out': 'tried it out', 'Team agreed': 'the team agreed', Numbers: 'the numbers showed it', 'Someone decided': 'someone decided' };
export function sayHow(how, details) {
  const parts = how.map((h) => HOW_SAID[h] ?? h);
  const said = parts.length > 1 ? `${parts.slice(0, -1).join(', ')}, and ${parts.at(-1)}` : parts[0] ?? '';
  return [said && `${said[0].toUpperCase()}${said.slice(1)}.`, details].filter(Boolean).join(' ');
}
export function useStats(knowledge) {
  const times = knowledge.log.filter((l) => l.state === 'answered' && l.ms > 0).map((l) => l.ms).sort((a, b) => a - b);
  const mid = times.length >> 1;
  const sum = (key) => knowledge.corrections.reduce((n, c) => n + c[key], 0);
  return {
    answered: times.length,
    quick: times.filter((ms) => ms <= 60_000).length,
    median: times.length ? (times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2) : null,
    offered: sum('offered'),
    leftOut: sum('leftOut'),
    corrected: sum('corrected'),
  };
}

// ---------- the made-up start ----------

/** Three made-up projects and two earlier days, so that there is something to copy at once. */
export function seed(today, now) {
  const day = firstDay(today);
  const back = (n) => { let d = day; for (let i = 0; i < n; i += 1) d = lastWorkDay(d); return d; };
  const answered = (fields) => ({ ...blankEntry(), state: 'answered', progress: true, hasIdeas: false, hasDecisions: false, ...fields });
  const update = (news) => ({ ...blankOpen(), choice: 'update', news, outcome: 'open' });
  const skip = () => ({ ...blankOpen(), choice: 'skip' });
  const [d1, d2] = [back(1), back(2)];
  const projects = [
    {
      id: 'store-app', name: 'Store app refresh', status: 'On track',
      now: 'The new start page is ready. Six store managers are trying it this week.',
      actions: [{ id: 'sa-a1', text: 'Collect the comments of the six store managers.' }, { id: 'sa-a2', text: 'Draw the new stock page.' }],
      blockers: [],
      ideas: [],
      decisions: [
        { id: 'sa-d1', name: 'Show the stock before the price', why: 'Staff look for the stock nine times out of ten.', how: ['Numbers'], details: 'Counted in two stores.', day: back(12), outcome: 'accepted', idea: { why: 'Staff scroll past the price to find the stock.', since: back(17), news: [{ day: back(14), text: 'Two stores count what staff look up.' }] } },
        { id: 'sa-d2', name: 'Voice search in the app', why: 'The shop floor is too loud. It heard half of the words wrong.', how: ['Tried it out'], details: '', day: back(8), outcome: 'rejected', idea: { why: 'Staff often have no free hand.', since: back(13), news: [{ day: back(9), text: 'Tried it for a day in one store.' }] } },
      ],
    },
    {
      id: 'returns-page', name: 'Returns page', status: 'At risk',
      now: 'Customers can start a return online. Uploading a photo still fails on some phones.',
      actions: [{ id: 'rp-a1', text: 'Find out which phones fail to upload a photo.' }, { id: 'rp-a2', text: 'Write the help text for returns without a receipt.' }],
      blockers: [{ id: 'rp-b1', text: 'Photo upload fails on older Android phones.' }],
      ideas: [
        { id: 'rp-i1', name: 'Print the return label in the store', why: 'Many customers have no printer at home.', since: back(5), news: [{ day: d1, text: 'Two stores have a label printer that is free in the morning.' }] },
      ],
      decisions: [
        { id: 'rp-d1', name: 'Pay the money back within five days', why: 'Customers call us after a week.', how: ['Team agreed', 'Numbers'], details: '', day: back(15), outcome: 'decided' },
        { id: 'rp-d2', name: 'A chat window on the returns page', why: 'Nobody has time to answer it in the evening, when most people return things.', how: ['Team agreed'], details: '', day: back(10), outcome: 'rejected', idea: { why: 'People leave the page when they have a question.', since: back(16), news: [] } },
      ],
    },
    {
      id: 'loyalty-cards', name: 'Loyalty cards', status: 'Stuck',
      now: 'The card design is final. The test in the first store waits for the test cards.',
      actions: [{ id: 'lc-a1', text: 'Call the supplier about the test cards.' }],
      blockers: [{ id: 'lc-b1', text: 'The supplier has not sent the test cards.' }],
      ideas: [
        { id: 'lc-i1', name: 'Plastic cards instead of paper', why: 'Customers say that paper looks cheap.', since: back(6), news: [{ day: back(5), text: 'Asked the supplier for five of each kind.' }, { day: d1, text: 'Both kinds are ordered.' }] },
        { id: 'lc-i2', name: 'A sticker on the phone', why: 'Nobody forgets their phone, but many people forget their card.', since: back(5), news: [{ day: d2, text: 'It needs new readers. Asking for a price.' }] },
        { id: 'lc-i3', name: 'A family card for one household', why: 'Families collect on three cards and never reach a reward.', since: d2, news: [{ day: d1, text: 'Asked the legal team.' }] },
      ],
      decisions: [
        { id: 'lc-d1', name: 'Points instead of discounts', why: 'Stores can explain points faster.', how: ['Tried it out', 'Team agreed'], details: 'One week in two stores.', day: back(13), outcome: 'accepted', idea: { why: 'Nobody understands the discount table.', since: back(18), news: [{ day: back(15), text: 'One store explains points, one explains discounts.' }] } },
        { id: 'lc-d2', name: 'Send the cards by post', why: 'It took over two weeks in the trial.', how: ['Tried it out'], details: '', day: back(8), outcome: 'rejected', idea: { why: 'Customers would not have to wait at the till.', since: back(19), news: [{ day: back(17), text: 'Sent 20 cards to our own homes.' }] } },
        { id: 'lc-d3', name: 'Start with one store', why: 'A mistake is easier to repair in one store.', how: ['Team agreed'], details: '', day: back(7), outcome: 'decided' },
      ],
    },
  ];
  const days = [
    {
      ...blankDay(d2), updatedAt: now, entries: {
        'store-app': answered({ progressText: 'The new start page is ready. Six store managers got it today.', actions: 'Collect the comments of the six store managers.\nDraw the new stock page.' }),
        'returns-page': answered({ progressText: 'Most phones can send a photo now.', actions: 'Find out which phones fail to upload a photo.', blockers: 'Photo upload fails on older Android phones.', open: { 'rp-i1': skip() } }),
        'loyalty-cards': answered({ progressText: 'The card design is final.', actions: 'Call the supplier about the test cards.', blockers: 'The supplier has not sent the test cards.', hasIdeas: true, newIdeas: [{ id: 'lc-i3', name: 'A family card for one household', why: 'Families collect on three cards and never reach a reward.' }], open: { 'lc-i1': skip(), 'lc-i2': update('It needs new readers. Asking for a price.') } }),
      },
    },
    {
      ...blankDay(d1), updatedAt: now, entries: {
        'store-app': { ...blankEntry(), state: 'skipped' },
        'returns-page': answered({ progressText: 'Customers can start a return online.', actions: 'Find out which phones fail to upload a photo.\nWrite the help text for returns without a receipt.', blockers: 'Photo upload fails on older Android phones.', open: { 'rp-i1': update('Two stores have a label printer that is free in the morning.') } }),
        'loyalty-cards': answered({ progressText: 'The first store is ready for the test.', actions: 'Call the supplier about the test cards.', blockers: 'The supplier has not sent the test cards.', open: { 'lc-i1': update('Both kinds are ordered.'), 'lc-i2': skip(), 'lc-i3': update('Asked the legal team.') } }),
      },
    },
  ];
  return { knowledge: { day, savedDay: null, projects, log: [], corrections: [], updatedAt: now }, days };
}
