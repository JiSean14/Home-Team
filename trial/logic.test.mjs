import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from './logic.js';
import { buildPrompt, needsAI, parseReply, scoreDay, readTestDay, MODELS, isModel } from './sorting.js';

const WED = '2026-12-30';
const THU = '2026-12-31';
const start = () => {
  const { knowledge, days } = L.seed(WED, 1);
  return { knowledge, days, today: L.blankDay(knowledge.day) };
};
const quiet = { progress: false, hasIdeas: false, hasDecisions: false };
const project = (k, id) => k.projects.find((p) => p.id === id);
const idea = (id, name, why) => ({ id, name, why });
const decision = (id, name, why, how = ['Team agreed']) => ({ id, name, why, how, details: '' });
/** Answers a project, and skips its open ideas unless they are given. */
const answer = (dayDoc, k, pid, fields) => {
  const skips = Object.fromEntries(L.visibleIdeas(project(k, pid), k.day).map((i) => [i.id, { ...L.blankOpen(), choice: 'skip' }]));
  const open = { ...skips, ...fields.open };
  return L.finishEntry(L.editEntry(dayDoc, pid, { ...quiet, ...fields, open }), pid);
};
const save = (k, dayDoc, sorted = null) =>
  L.applyProposal(k, { ...dayDoc, proposal: L.buildProposal({ knowledge: k, dayDoc, sorted, model: null }) }, 5);
const next = (k, dayDoc) => L.moveToDay(k, dayDoc, L.nextWorkDay(k.day), 6);
const reply = (changes, more = {}) => JSON.stringify({ changes, similar: [], against: [], ...more });

test('days: names, weekends and the first day', () => {
  assert.equal(L.longDay('2027-01-05'), 'Tuesday 5 January');
  assert.equal(L.shortDay('2027-01-01'), 'Fri 1 Jan');
  assert.equal(L.nextWorkDay('2027-01-01'), '2027-01-04');
  assert.equal(L.firstDay('2027-01-02'), '2027-01-04');
  assert.equal(L.localDay(new Date(2026, 11, 30, 23, 59)), WED);
  assert.equal(L.sayDay('2026-12-29', WED), 'yesterday');
});

test('check 2: the day is done only when every project is answered or skipped', () => {
  const { knowledge: k, today } = start();
  let d = L.skipProject(today, 'store-app');
  d = answer(d, k, 'returns-page', {});
  assert.equal(L.isDayDone(d, k.projects), false);
  assert.equal(L.nextWaiting(d, k.projects, 'returns-page'), 'loyalty-cards');
  assert.equal(L.nextWaiting(d, k.projects, 'loyalty-cards'), null);
  assert.equal(L.isDayDone(L.skipProject(d, 'loyalty-cards'), k.projects), true);
  const back = L.undoSkip(d, 'store-app');
  assert.deepEqual(L.countDay(back, k.projects), { answered: 1, skipped: 0, waiting: 2 });
});

test('a skip keeps what was typed, and it is not used', () => {
  const { knowledge: k, today } = start();
  const typed = L.editEntry(today, 'store-app', { progress: true, progressText: 'Half a sentence' });
  const skipped = L.skipProject(typed, 'store-app');
  assert.equal(L.undoSkip(skipped, 'store-app').entries['store-app'].progressText, 'Half a sentence');
  assert.equal(needsAI(k, skipped.entries), false);
  assert.ok(!buildPrompt(k, skipped.entries).includes('Half a sentence'));
});

test('changing a finished answer opens the entry again and drops what was sorted', () => {
  const { knowledge: k, today } = start();
  const done = { ...answer(today, k, 'store-app', {}), proposal: { model: null, changes: [], dropped: 0 } };
  assert.equal(L.noteEntry(done, 'store-app', { ms: 900 }).proposal, done.proposal);
  const edited = L.editEntry(done, 'store-app', { actions: 'New' });
  assert.equal(edited.entries['store-app'].state, 'waiting');
  assert.equal(edited.proposal, null);
});

test('checks 5 and 16: nothing changes before saving, and a change left out never appears', () => {
  const { knowledge: k, today } = start();
  const before = structuredClone(k);
  const d = answer(today, k, 'loyalty-cards', { progress: true, progressText: 'The test cards came.', hasIdeas: true, newIdeas: [idea('n1', 'Sign up at the till', 'People forget it at home.')] });
  const sorted = parseReply(reply([{ project: 'loyalty-cards', kind: 'blocker', op: 'remove', id: 'lc-b1', quote: 'The test cards came' }]), k, d.entries);
  let proposal = L.buildProposal({ knowledge: k, dayDoc: d, sorted, model: 'x' });
  assert.deepEqual(k, before);
  assert.equal(proposal.changes.length, 2);
  proposal = L.setLeftOut(proposal, proposal.changes.find((c) => c.kind === 'blocker').id, true);
  const saved = L.applyProposal(k, { ...d, proposal }, 9);
  assert.equal(project(saved, 'loyalty-cards').blockers.length, 1);
  assert.equal(project(saved, 'loyalty-cards').ideas.at(-1).name, 'Sign up at the till');
  assert.deepEqual(saved.corrections, [{ day: WED, offered: 1, leftOut: 1, corrected: 0 }]);
  assert.deepEqual(k, before);
});

test('check 16: when sorting fails the answers are untouched, and ideas and decisions can be saved alone', () => {
  const { knowledge: k, today } = start();
  const d = answer(today, k, 'store-app', { actions: 'Draw the stock page', hasDecisions: true, newDecisions: [decision('n1', 'Ship on Monday', 'It is ready.')] });
  const before = structuredClone(d);
  assert.throws(() => parseReply('Sorry, I cannot do that.', k, d.entries));
  assert.throws(() => parseReply('{"changes":[{"project":"store-app","ki', k, d.entries));
  assert.throws(() => parseReply('{"answer":1}', k, d.entries));
  assert.deepEqual(d, before);
  const saved = save(k, d);
  assert.deepEqual(project(saved, 'store-app').actions, project(k, 'store-app').actions);
  assert.equal(project(saved, 'store-app').decisions.at(-1).name, 'Ship on Monday');
});

test('check 17: copy adds to typed text, undo takes it out, and the day is named', () => {
  const { days } = start();
  const read = (pid, field) => L.lastAnswer(days, pid, WED, L.readField(field));
  assert.deepEqual(read('returns-page', 'blockers'), { day: '2026-12-29', text: 'Photo upload fails on older Android phones.' });
  assert.equal(read('store-app', 'actions').day, '2026-12-28');
  assert.equal(read('store-app', 'blockers'), null);
  assert.equal(L.lastAnswer(days, 'loyalty-cards', WED, L.readNews('lc-i2')).text, 'It needs new readers. Asking for a price.');

  assert.equal(L.addCopy('', 'Old'), 'Old');
  assert.equal(L.addCopy('Mine', 'Old'), 'Mine\nOld');
  assert.equal(L.undoCopy('Mine\nOld', 'Old'), 'Mine');
  assert.equal(L.undoCopy('Mine\nOld and more', 'Old'), 'Mine and more');
  assert.equal(L.canUndoCopy('Mine\nOlder', 'Old'), true);
  assert.equal(L.canUndoCopy('Mine', 'Old'), false);
});

test('check 18: No to progress drops its text, and the entry can be saved at once', () => {
  const entry = { ...L.blankEntry(), ...quiet, progressText: 'Typed before No' };
  assert.equal(L.canSave(entry, []), true);
  assert.deepEqual(L.answerTexts(entry), []);
});

test('page 1 names each question that still has to be answered', () => {
  assert.deepEqual(L.missingPage1(L.blankEntry()).map((m) => m.id), ['progress', 'hasIdeas', 'hasDecisions']);
  const half = { ...L.blankEntry(), ...quiet, hasIdeas: true, newIdeas: [idea('a', 'Name only', ''), idea('b', '', '')], hasDecisions: true, newDecisions: [decision('d', 'What', '', [])] };
  assert.deepEqual(L.missingPage1(half).map((m) => m.id), ['idea-a-why', 'dec-d-why', 'dec-d-how']);
  assert.equal(L.canLeavePage1({ ...half, newIdeas: [idea('b', '', '')], hasDecisions: false }), false);
});

test('checks 20 and 23: a new idea is on page 2 every day from the next one, and skipping keeps it', () => {
  let { knowledge: k, today: d } = start();
  d = answer(L.skipProject(L.skipProject(d, 'returns-page'), 'loyalty-cards'), k, 'store-app', { hasIdeas: true, newIdeas: [idea('n1', 'Dark mode', 'Night shifts.')] });
  k = save(k, d);
  assert.deepEqual(L.visibleIdeas(project(k, 'store-app'), WED), []);
  k = next(k, d);
  assert.equal(k.day, THU);
  const names = () => L.visibleIdeas(project(k, 'store-app'), k.day).map((i) => i.name);
  assert.deepEqual(names(), ['Dark mode']);

  const entry = { ...L.blankEntry(), ...quiet };
  const ideas = L.visibleIdeas(project(k, 'store-app'), k.day);
  assert.equal(L.canSave(entry, ideas), false);
  assert.equal(L.canSave({ ...entry, open: { n1: { ...L.blankOpen(), choice: 'skip' } } }, ideas), true);
  d = answer(L.blankDay(THU), k, 'store-app', {});
  k = next(save(k, d), d);
  assert.deepEqual(names(), ['Dark mode']);
  d = L.skipProject(L.blankDay(k.day), 'store-app');
  k = next(save(k, d), d);
  assert.deepEqual(names(), ['Dark mode']);
});

test('checks 21 and 22: closing needs why and how, moves the idea with its news, and it can come back', () => {
  let { knowledge: k, today: d } = start();
  const cards = () => project(k, 'loyalty-cards');
  const plastic = cards().ideas.find((i) => i.id === 'lc-i1');
  const accept = { ...L.blankOpen(), choice: 'update', outcome: 'accept', news: 'The paper card tore.' };
  const entryWith = (o) => ({ ...L.blankEntry(), ...quiet, open: { 'lc-i1': o } });
  assert.deepEqual(L.missingPage2(entryWith(accept), [plastic]).map((m) => m.id), ['open-lc-i1-why', 'open-lc-i1-how']);
  assert.equal(L.canSave(entryWith({ ...accept, why: 'It lasts.' }), [plastic]), false);
  const full = { ...accept, why: 'It lasts.', how: ['Tried it out', 'Team agreed'], details: 'In one store.' };
  assert.equal(L.canSave(entryWith(full), [plastic]), true);

  d = answer(d, k, 'loyalty-cards', { open: { 'lc-i1': full } });
  k = next(save(k, d), d);
  assert.ok(!L.visibleIdeas(cards(), k.day).some((i) => i.id === 'lc-i1'));
  const made = cards().decisions.at(-1);
  assert.equal(made.outcome, 'accepted');
  assert.equal(made.why, 'It lasts.');
  assert.deepEqual(made.idea.news, [...plastic.news, { day: WED, text: 'The paper card tore.' }]);
  assert.equal(L.sayHow(made.how, made.details), 'Tried it out, and the team agreed. In one store.');

  k = L.reopenIdea(k, 'loyalty-cards', made.id, 7);
  const back = L.visibleIdeas(cards(), k.day).find((i) => i.id === 'lc-i1');
  assert.equal(back.name, 'Plastic cards instead of paper');
  assert.equal(cards().decisions.at(-1).id, made.id);
  assert.equal(L.canReopen(cards(), made), false);
  assert.equal(L.reopenIdea(k, 'loyalty-cards', made.id, 8), k);

  d = answer(L.blankDay(k.day), k, 'loyalty-cards', { open: { 'lc-i1': { ...full, outcome: 'reject' } } });
  k = save(k, d);
  assert.equal(new Set(cards().decisions.map((x) => x.id)).size, cards().decisions.length);
  assert.equal(L.canReopen(cards(), cards().decisions.at(-1)), true);
  assert.equal(L.canReopen(cards(), cards().decisions.find((x) => x.id === made.id)), false);
});

test('an idea opened again after the entry was finished waits for the next day', () => {
  const { knowledge: k, today } = start();
  const d = answer(today, k, 'returns-page', {});
  const old = project(k, 'returns-page').decisions.find((x) => x.id === 'rp-d2');
  const later = L.skipReopened(d, 'returns-page', old);
  const after = L.reopenIdea(k, 'returns-page', old.id, 7);
  assert.equal(L.canSave(later.entries['returns-page'], L.visibleIdeas(project(after, 'returns-page'), WED)), true);
});

test('check 24: AI cannot touch an idea or a decision', () => {
  const { knowledge: k, today } = start();
  const d = answer(today, k, 'loyalty-cards', { actions: 'Accept the plastic cards' });
  const tries = ['idea', 'close', 'news', 'decision'].map((kind) => ({ project: 'loyalty-cards', kind, op: 'change', id: 'lc-i1', target: 'lc-i1', text: 'Other name', outcome: 'accepted', quote: 'Accept the plastic cards' }));
  const sorted = parseReply(reply(tries), k, d.entries);
  assert.deepEqual([sorted.changes, sorted.dropped], [[], 4]);
  const saved = save(k, d, sorted);
  assert.deepEqual(project(saved, 'loyalty-cards').ideas, project(k, 'loyalty-cards').ideas);
  assert.deepEqual(project(saved, 'loyalty-cards').decisions, project(k, 'loyalty-cards').decisions);
});

test('check 25: a decision that was no idea is under Decisions and never on page 2', () => {
  let { knowledge: k, today: d } = start();
  d = answer(d, k, 'store-app', { hasDecisions: true, newDecisions: [decision('n1', 'Ship on Monday', 'It is ready.')] });
  k = next(save(k, d), d);
  assert.equal(project(k, 'store-app').decisions.at(-1).outcome, 'decided');
  assert.deepEqual(L.visibleIdeas(project(k, 'store-app'), k.day), []);
});

test('a closed idea can be opened again instead of a new one, and an old decision can be replaced', () => {
  const { knowledge: k, today } = start();
  const d = answer(today, k, 'loyalty-cards', {
    hasIdeas: true, newIdeas: [idea('n1', 'Mail the cards', 'The till is slow.')],
    hasDecisions: true, newDecisions: [decision('n2', 'Start in all stores', 'We are late.')],
  });
  const sorted = parseReply(reply([], { similar: [{ idea: 'n1', decision: 'lc-d2' }, { idea: 'n1', decision: 'nope' }], against: [{ decision: 'n2', with: 'lc-d3' }] }), k, d.entries);
  assert.equal(sorted.dropped, 1);
  let p = L.buildProposal({ knowledge: k, dayDoc: d, sorted, model: 'x' });
  const [a, b] = p.changes;
  assert.deepEqual([a.similar, b.against], ['lc-d2', 'lc-d3']);
  assert.deepEqual(L.openQuestions(p).map((c) => c.id), [b.id]);
  assert.deepEqual(L.openQuestions(L.setLeftOut(p, b.id, true)), []);
  p = L.setReplaces(L.setUseOld(p, a.id, true), b.id, true);
  assert.deepEqual(L.openQuestions(p), []);
  const cards = project(L.applyProposal(k, { ...d, proposal: p }, 9), 'loyalty-cards');
  assert.ok(!cards.ideas.some((i) => i.name === 'Mail the cards'));
  assert.equal(cards.ideas.at(-1).name, 'Send the cards by post');
  assert.equal(cards.ideas.at(-1).news.at(-1).text, 'The till is slow.');
  assert.equal(cards.decisions.find((x) => x.id === 'lc-d3').replacedBy, 'n2');
  assert.ok(cards.decisions.some((x) => x.id === 'n2'));
});

test('a correction counts once, and an empty one is none', () => {
  const { knowledge: k, today } = start();
  const d = answer(today, k, 'store-app', { blockers: 'The test server is down' });
  const sorted = parseReply(reply([{ project: 'store-app', kind: 'blocker', op: 'add', text: 'The server is down.', quote: 'test server is down' }]), k, d.entries);
  let p = L.buildProposal({ knowledge: k, dayDoc: d, sorted, model: 'x' });
  p = L.correctChange(p, 'c1', 'The test server is down.');
  assert.equal(p.changes[0].corrected, true);
  assert.equal(L.correctChange(p, 'c1', ' ').changes[0].corrected, false);
  const saved = L.applyProposal(k, { ...d, proposal: p }, 9);
  assert.equal(project(saved, 'store-app').blockers[0].text, 'The test server is down.');
  assert.deepEqual(saved.corrections, [{ day: WED, offered: 1, leftOut: 0, corrected: 1 }]);
});

test('saving twice changes nothing the second time', () => {
  const { knowledge: k, today } = start();
  const d = answer(today, k, 'store-app', { hasIdeas: true, newIdeas: [idea('n1', 'Dark mode', 'Night shifts.')] });
  const dayDoc = { ...d, proposal: L.buildProposal({ knowledge: k, dayDoc: d, sorted: null, model: null }) };
  const once = L.applyProposal(k, dayDoc, 5);
  assert.equal(project(once, 'store-app').ideas.length, 1);
  assert.deepEqual(L.applyProposal(once, dayDoc, 6), once);
});

test('the next day opens only when today is saved or every project is skipped', () => {
  const { knowledge: k, today } = start();
  const skipped = k.projects.reduce((d, p) => L.skipProject(d, p.id), today);
  const mixed = answer(skipped, k, 'store-app', {});
  assert.equal(L.canGoToNextDay(k, skipped), true);
  assert.equal(L.canGoToNextDay(k, mixed), false);
  assert.equal(L.canGoToNextDay(save(k, mixed), mixed), true);
  assert.equal(L.moveToDay(k, skipped, THU, 1).log.length, 3);
});

test('on opening the day moves with the calendar, unless answers wait', () => {
  const { knowledge: k, today } = start();
  const typed = L.editEntry(today, 'store-app', { actions: 'Half' });
  assert.equal(L.dayOnOpen(k, today, WED), 'stay');
  assert.equal(L.dayOnOpen(k, today, THU), 'move');
  assert.equal(L.dayOnOpen(k, typed, THU), 'waits');
  assert.equal(L.dayOnOpen(k, L.skipProject(typed, 'store-app'), THU), 'move');
  assert.equal(L.dayOnOpen(k, today, '2027-01-02'), 'stay');
  assert.equal(L.dayOnOpen({ ...k, savedDay: WED }, typed, THU), 'move');
  assert.equal(L.dayOnOpen({ ...k, day: '2027-01-05' }, today, THU), 'stay');
});

test('two devices on one day keep the answers of both', () => {
  const { today } = start();
  const base = L.editEntry(today, 'store-app', { actions: 'Morning' });
  const mine = { ...L.editEntry(L.noteEntry(base, 'store-app', { ms: 5000 }), 'returns-page', { actions: 'Computer' }), proposal: { model: null, changes: [], dropped: 0 } };
  const theirs = L.editEntry(L.editEntry(base, 'store-app', { actions: 'Phone' }), 'loyalty-cards', { blockers: 'Phone' });
  const both = L.mergeDays(base, mine, theirs);
  assert.deepEqual(['store-app', 'returns-page'].map((p) => both.entries[p].actions), ['Phone', 'Computer']);
  assert.equal(both.entries['loyalty-cards'].blockers, 'Phone');
  assert.equal(both.proposal, null);
  assert.equal(L.mergeDays(base, mine, base).proposal, mine.proposal);
  assert.equal(L.mergeDays(null, mine, theirs).entries['store-app'].actions, 'Morning');
});

test('time counts only while someone is there', () => {
  assert.equal(L.activeTime({ from: 0, to: 1000, lastInput: 0, visible: true }), 1000);
  assert.equal(L.activeTime({ from: 70_000, to: 71_000, lastInput: 0, visible: true }), 0);
  assert.equal(L.activeTime({ from: 0, to: 1000, lastInput: 0, visible: false }), 0);
  assert.equal(L.activeTime({ from: 0, to: 50_000, lastInput: 49_000, visible: true }), 2000);
  const log = [30_000, 60_000, 90_000, 0].map((ms) => ({ day: WED, project: 'x', ms, state: 'answered' }));
  const s = L.useStats({ log: [...log, { ms: 5, state: 'skipped' }], corrections: [] });
  assert.deepEqual([s.answered, s.quick, s.median], [3, 2, 60_000]);
});

// ---------- the AI reply ----------

test('the prompt holds the answered projects and no others', () => {
  const { knowledge: k, today } = start();
  const d = answer(L.skipProject(today, 'returns-page'), k, 'store-app', { actions: 'Draw the stock page' });
  const prompt = buildPrompt(k, d.entries);
  assert.ok(prompt.includes('Draw the stock page') && prompt.includes('sa-a1'));
  assert.ok(!prompt.includes('Returns page') && !prompt.includes('lc-b1'));
  assert.equal(needsAI(k, d.entries), true);
  assert.equal(needsAI(k, answer(today, k, 'store-app', {}).entries), false);
});

test('a reply is found in a fence, and quotes may differ in case, spaces and quote marks', () => {
  const { knowledge: k, today } = start();
  const d = answer(today, k, 'loyalty-cards', { progress: true, progressText: 'The supplier’s test cards\ncame today, all "good".' });
  const text = `Here it is:\n\`\`\`json\n${reply([
    { project: 'loyalty-cards', kind: 'blocker', op: 'remove', id: 'lc-b1', quote: 'the supplier\'s  TEST cards came today, all “good”' },
    { project: 'loyalty-cards', kind: 'status', op: 'change', text: 'on track', quote: 'came today' },
  ])}\n\`\`\``;
  const { changes, dropped } = parseReply(text, k, d.entries);
  assert.equal(dropped, 0);
  assert.deepEqual(changes.map((c) => [c.kind, c.op, c.old, c.text]), [
    ['blocker', 'remove', 'The supplier has not sent the test cards.', undefined],
    ['status', 'change', 'Stuck', 'On track'],
  ]);
});

test('a change that does not fit the answers or the notes is dropped and counted', () => {
  const { knowledge: k, today } = start();
  const d = answer(L.skipProject(today, 'returns-page'), k, 'loyalty-cards', { actions: 'Call the supplier about the test cards. Order more.' });
  const good = { project: 'loyalty-cards', kind: 'action', op: 'add', text: 'Order more.', quote: 'Order more' };
  const bad = [
    { ...good, project: 'nope' }, { ...good, project: 'returns-page' }, { ...good, kind: 'note' }, { ...good, op: 'move' },
    { ...good, op: 'change', id: 'nope' }, { ...good, op: 'remove', id: 'lc-b1' }, { ...good, text: ' ' },
    { ...good, quote: 'order less' }, { ...good, quote: '' }, { ...good, quote: 'der more' },
    { ...good, text: 'call the supplier about the test cards' }, { ...good, kind: 'status', op: 'change', text: 'Fine' },
    { ...good, kind: 'status', op: 'change', text: 'Stuck' }, { ...good, op: 'change', id: 'lc-a1', text: 'Call the supplier about the test cards.' },
    good, null,
  ];
  const out = parseReply(reply([good, ...bad]), k, d.entries);
  assert.equal(out.changes.length, 1);
  assert.equal(out.dropped, bad.length);
});

test('the model that answered is recognised', () => {
  assert.equal(isModel('haiku', `${MODELS.haiku.id}-20261101`), true);
  assert.equal(isModel('haiku', MODELS.sonnet.id), false);
  assert.equal(isModel('haiku', undefined), false);
});

// ---------- the counting ----------

const testDay = () => readTestDay({
  id: 't1', title: 'Counting',
  knowledge: { projects: [{ id: 'p', name: 'Bikes', status: 'Stuck', now: 'Waiting.', actions: [{ id: 'a1', text: 'Call Ben.' }], blockers: [{ id: 'b1', text: 'No tyres.' }] }, { id: 'q', name: 'Boats' }] },
  entries: { p: { progress: true, progressText: 'The tyres came', actions: 'paint 12 frames' }, q: { progress: false, actions: 'rest' } },
  expected: {
    units: [
      { project: 'p', kind: 'blocker', gone: 'b1' }, { project: 'p', kind: 'action', gone: 'a1' },
      { project: 'p', kind: 'action', has: [['paint', 'color'], ['frames']] }, { project: 'p', kind: 'status', is: 'On track' },
    ],
    optional: [{ project: 'p', kind: 'action', has: [['order']] }],
    similar: [{ idea: 'i1', decision: 'd1' }],
  },
});
const score = (result) => { const day = testDay(); return scoreDay(day.expected, { similar: [], against: [], ...result }, day); };
const made = (fields) => ({ project: 'p', by: 'ai', leftOut: false, corrected: false, ...fields });

test('counting: a day with known mistakes', () => {
  const s = score({
    changes: [
      made({ kind: 'blocker', op: 'remove', target: 'b1', old: 'No tyres.' }),
      made({ kind: 'action', op: 'change', target: 'a1', old: 'Call Ben.', text: 'Paint 12 frames for Mira by 9 May.' }),
      made({ kind: 'status', op: 'change', text: 'Done' }),
      made({ kind: 'action', op: 'add', text: 'Order more paint.' }),
      made({ kind: 'action', op: 'add', text: 'Paint the frames.' }),
      made({ kind: 'now', op: 'change', text: 'The tyres came.' }),
      made({ project: 'q', kind: 'now', op: 'change', text: 'It rests.' }),
    ],
    against: [{ decision: 'x', with: 'y' }],
  });
  // Right: blocker, old action, new action. Wrong: Done, the doubled action, "now" without progress, the pair. Missed: On track, the similar idea.
  assert.deepEqual([s.right, s.wrong, s.missed], [3, 4, 2]);
  assert.deepEqual(s.invented, ['9', 'Mira', 'May']);
  assert.equal(s.details.filter((x) => x.startsWith('Wrong')).length, 4);
});

test('counting: a perfect day, a failed day, and an order that must not matter', () => {
  const perfect = [
    made({ kind: 'blocker', op: 'remove', target: 'b1' }), made({ kind: 'action', op: 'change', target: 'a1', text: 'Paint 12 frames.' }),
    made({ kind: 'status', op: 'change', text: 'On track' }),
  ];
  const p = score({ changes: perfect, similar: [{ idea: 'i1', decision: 'd1' }] });
  assert.deepEqual([p.right, p.wrong, p.missed, p.invented], [5, 0, 0, []]);
  const failed = score({ error: 'no answer' });
  assert.deepEqual([failed.right, failed.wrong, failed.missed], [0, 0, 5]);

  const day = readTestDay({ ...testDay(), expected: { units: [{ project: 'p', kind: 'action', has: [['paint']] }, { project: 'p', kind: 'action', has: [['frames']] }] } });
  const both = [made({ kind: 'action', op: 'add', text: 'Paint frames.' }), made({ kind: 'action', op: 'add', text: 'Paint doors.' })];
  for (const changes of [both, [...both].reverse()]) {
    const s = scoreDay(day.expected, { changes, similar: [], against: [] }, day);
    assert.deepEqual([s.right, s.wrong, s.missed], [2, 0, 0]);
  }
});
