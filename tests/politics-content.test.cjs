const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const filename = path.join(__dirname, '../extension/politics-data.js');
function curriculum() {
  assert.ok(fs.existsSync(filename), 'politics curriculum must be available offline');
  return require(filename);
}

test('politics loads in Node and as an offline browser global', () => {
  const data = curriculum();
  const context = {};
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), context);
  assert.deepEqual(Object.keys(context.KAOYAN_POLITICS).sort(), ['chapters', 'materials', 'points', 'questions', 'subjects']);
  assert.equal(context.KAOYAN_POLITICS.points.length, data.points.length);
});

test('politics supplies six course branches and substantial chapter coverage', () => {
  const { subjects, chapters, points } = curriculum();
  assert.deepEqual(subjects.map(s => s.id), ['pm', 'ph', 'pt', 'px', 'pl', 'pc']);
  for (const subject of subjects) {
    for (const key of ['id', 'name', 'short', 'en', 'tag']) assert.ok(subject[key]?.trim(), `${subject.id}.${key}`);
    assert.equal(subject.course, 'politics');
    assert.ok(chapters.filter(c => c.subject === subject.id).length >= 3, `${subject.id} chapters`);
    assert.ok(points.filter(p => p.subject === subject.id).length >= 10, `${subject.id} cards`);
  }
  assert.ok(chapters.length >= 24);
  assert.ok(points.length >= 115);
});

test('every politics card links to its subject and chapter and has useful study fields', () => {
  const { subjects, chapters, points } = curriculum();
  const subjectsById = new Map(subjects.map(s => [s.id, s]));
  const chaptersById = new Map(chapters.map(c => [c.id, c]));
  assert.equal(chaptersById.size, chapters.length, 'chapter IDs must be unique');
  assert.equal(new Set(points.map(p => p.id)).size, points.length, 'card IDs must be unique');
  for (const chapter of chapters) {
    assert.ok(subjectsById.has(chapter.subject), chapter.id);
    assert.ok(chapter.title.length >= 4, chapter.id);
    assert.ok(points.some(p => p.chapter === chapter.id), `${chapter.id} cannot be empty`);
  }
  for (const point of points) {
    assert.ok(subjectsById.has(point.subject), point.id);
    assert.equal(chaptersById.get(point.chapter)?.subject, point.subject, `${point.id} chapter subject`);
    for (const key of ['title', 'core', 'formula', 'trap', 'question', 'answer']) {
      assert.equal(typeof point[key], 'string', `${point.id}.${key}`);
      assert.ok(point[key].trim().length >= (key === 'core' ? 30 : 4), `${point.id}.${key} must be substantive`);
    }
  }
});

test('politics offers original single and exact-set multi questions with valid answers', () => {
  const { subjects, points, questions } = curriculum();
  assert.ok(questions.length >= 44);
  assert.ok(questions.filter(q => Array.isArray(q.answer)).length >= 20);
  assert.ok(questions.some(q => Array.isArray(q.answer) && q.answer.length === 2), 'multi-answer questions must not reveal a fixed correct-option count');
  assert.ok(questions.some(q => Array.isArray(q.answer) && q.answer.length === 3), 'multi-answer practice includes three-correct cases');
  assert.ok(questions.some(q => Number.isInteger(q.answer)), 'single-choice practice');
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  const pointsById = new Map(points.map(p => [p.id, p]));
  for (const subject of subjects) assert.ok(questions.filter(q => q.subject === subject.id).length >= 4, subject.id);
  for (const q of questions) {
    assert.match(q.id, /^pq/);
    assert.equal(pointsById.get(q.point)?.subject, q.subject, `${q.id} card link`);
    assert.ok(q.question.trim().length >= 8, q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, `${q.id} options must differ`);
    assert.ok(q.options.every(x => typeof x === 'string' && x.trim().length >= 2), q.id);
    const answer = Array.isArray(q.answer) ? q.answer : [q.answer];
    assert.ok(answer.length > 0 && answer.length < 4, `${q.id} answer must distinguish options`);
    if (Array.isArray(q.answer)) assert.ok(answer.length >= 2, `${q.id} is a true multiple choice`);
    assert.equal(new Set(answer).size, answer.length, `${q.id} duplicate answer index`);
    assert.ok(answer.every(i => Number.isInteger(i) && i >= 0 && i < 4), q.id);
    assert.ok(q.explanation.trim().length >= 20, `${q.id} explanation`);
    assert.ok(!q.options.some(o => /以上[皆均全都]|上述[皆均全都]/.test(o)), `${q.id} no all-of-above shorthand`);
  }
});

test('politics material drills are labeled self-authored and include usable reasoning', () => {
  const { materials } = curriculum();
  assert.ok(materials.length >= 6);
  assert.equal(new Set(materials.map(m => m.id)).size, materials.length);
  for (const material of materials) {
    assert.match(material.title + material.text, /自编/);
    assert.ok(material.text.length >= 100, material.id);
    assert.ok(material.questions.length >= 2, material.id);
    assert.ok(material.outline.length >= 3, material.id);
    assert.ok(material.outline.every(x => x.length >= 15), material.id);
    assert.ok(material.answer.length >= 150, material.id);
    assert.ok(material.tip.length >= 20, material.id);
  }
});

test('politics separates current-affairs verification from stable revision concepts', () => {
  const data = curriculum();
  const currentAffairs = data.points.filter(p => p.subject === 'pc');
  const text = currentAffairs.map(p => [p.title, p.core, p.formula, p.trap, p.answer].join(' ')).join('\n');
  assert.match(text, /官方/);
  assert.match(text, /发布日期|发布日|日期/);
  assert.match(text, /原文/);
  assert.match(text, /年度|每年/);
  assert.match(text, /大纲/);
  assert.doesNotMatch(text, /2026年.{0,20}(?:已召开|召开了|通过了|发布了)/);
  assert.doesNotMatch(JSON.stringify(data), /(?:包中|必考|押中|完整收录所有真题)/);
});
