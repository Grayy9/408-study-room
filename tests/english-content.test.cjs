const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const filename = path.join(__dirname, '../extension/english-data.js');
const exists = fs.existsSync(filename);
const data = exists ? require(filename) : {};
const exportsRequired = ['subjects', 'chapters', 'points', 'questions', 'vocabulary', 'sentences', 'readings', 'writing'];
const nonempty = value => typeof value === 'string' && value.trim().length > 0;

test('English curriculum can be consumed by CommonJS and an offline browser script', () => {
  assert.ok(exists, 'English curriculum data file is present');
  assert.deepEqual(Object.keys(data).sort(), [...exportsRequired].sort());
  const browser = {};
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), browser, { timeout: 1000 });
  assert.ok(browser.KAOYAN_ENGLISH, 'script exposes KAOYAN_ENGLISH without module or network APIs');
  assert.equal(browser.KAOYAN_ENGLISH.points.length, data.points.length);
});

test('three English branches contain complete cards linked to at least 18 real chapters', () => {
  assert.deepEqual((data.subjects || []).map(s => s.id), ['ev', 'er', 'ew']);
  for (const subject of data.subjects) {
    for (const key of ['id', 'name', 'short', 'en', 'tag']) assert.ok(nonempty(subject[key]), `${subject.id}.${key}`);
    assert.equal(subject.course, 'english');
  }
  assert.ok(data.chapters.length >= 18);
  assert.ok(data.points.length >= 85);
  assert.equal(new Set(data.chapters.map(c => c.id)).size, data.chapters.length);
  assert.equal(new Set(data.points.map(p => p.id)).size, data.points.length);
  const chapterById = new Map(data.chapters.map(c => [c.id, c]));
  for (const chapter of data.chapters) {
    assert.ok(['ev', 'er', 'ew'].includes(chapter.subject));
    assert.ok(nonempty(chapter.title));
    assert.ok(data.points.filter(p => p.chapter === chapter.id).length >= 3, `${chapter.id} has substantive coverage`);
  }
  for (const point of data.points) {
    assert.match(point.id, /^(ev|er|ew)\d{3}$/);
    assert.equal(chapterById.get(point.chapter)?.subject, point.subject, `${point.id} chapter linkage`);
    for (const key of ['title', 'core', 'formula', 'trap', 'question', 'answer']) assert.ok(nonempty(point[key]), `${point.id}.${key}`);
    assert.ok(point.core.length >= 35, `${point.id} explains the concept`);
    assert.notEqual(point.question, point.answer);
  }
});

test('original single-choice practice has valid options, answer indices and card references', () => {
  assert.ok((data.questions || []).length >= 32);
  const points = new Map(data.points.map(p => [p.id, p]));
  assert.equal(new Set(data.questions.map(q => q.id)).size, data.questions.length);
  for (const q of data.questions) {
    assert.match(q.id, /^eq\d+$/);
    assert.equal(points.get(q.point)?.subject, q.subject, `${q.id} refers to its own branch`);
    assert.ok(nonempty(q.question));
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.ok(q.options.every(nonempty));
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
    assert.ok(nonempty(q.explanation) && q.explanation.length >= 20);
  }
  for (const id of ['ev', 'er', 'ew']) assert.ok(data.questions.filter(q => q.subject === id).length >= 8);
});

test('curated vocabulary has at least 180 distinct words with usable original example pairs', () => {
  assert.ok((data.vocabulary || []).length >= 180);
  assert.equal(new Set(data.vocabulary.map(v => v.id)).size, data.vocabulary.length);
  assert.equal(new Set(data.vocabulary.map(v => v.word.toLowerCase())).size, data.vocabulary.length);
  for (const item of data.vocabulary) {
    for (const key of ['id', 'word', 'pos', 'meaning', 'example', 'translation']) assert.ok(nonempty(item[key]), `${item.id}.${key}`);
    assert.match(item.example, /[a-z]{3}/i);
    assert.match(item.translation, /[\u4e00-\u9fff]/);
  }
});

test('long sentences and original readings provide actual analysis and answer explanations', () => {
  assert.ok((data.sentences || []).length >= 8);
  for (const sentence of data.sentences) {
    for (const key of ['id', 'text', 'structure', 'translation', 'tip']) assert.ok(nonempty(sentence[key]));
    assert.ok(sentence.text.split(/\s+/).length >= 25, `${sentence.id} is a long sentence`);
  }
  assert.ok((data.readings || []).length >= 3);
  for (const reading of data.readings) {
    for (const key of ['id', 'title', 'text']) assert.ok(nonempty(reading[key]));
    assert.ok(reading.text.split(/\s+/).length >= 120);
    assert.ok(reading.questions.length >= 2);
    for (const q of reading.questions) {
      assert.ok(nonempty(q.question));
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options).size, 4);
      assert.ok(q.options.every(nonempty));
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
      assert.ok(nonempty(q.explanation));
    }
  }
});

test('writing tasks include actionable outlines, original English samples and review checklists', () => {
  assert.ok((data.writing || []).length >= 6);
  for (const task of data.writing) {
    for (const key of ['id', 'title', 'prompt', 'sample']) assert.ok(nonempty(task[key]));
    assert.ok(task.outline.length >= 3 && task.outline.every(nonempty));
    assert.ok(task.checklist.length >= 3 && task.checklist.every(nonempty));
    assert.ok(task.sample.split(/\s+/).length >= 75, `${task.id} includes a developed sample`);
  }
  for (const key of exportsRequired) assert.ok(!/TODO|待补充|占位内容|lorem ipsum/i.test(JSON.stringify(data[key])), `${key} has no placeholders`);
});
