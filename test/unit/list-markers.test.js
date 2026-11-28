import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toggleListMarker } from '../../src/renderer/list-markers.js';

test('記号の無い行に付け、すべて付いていれば外す', () => {
  assert.equal(toggleListMarker('a\nb', 'ul'), '- a\n- b');
  assert.equal(toggleListMarker('- a\n- b', 'ul'), 'a\nb');
  assert.equal(toggleListMarker('a\nb\nc', 'ol'), '1. a\n2. b\n3. c');
  assert.equal(toggleListMarker('1. a\n2) b', 'ol'), 'a\nb');
  assert.equal(toggleListMarker('a', 'task'), '- [ ] a');
  assert.equal(toggleListMarker('- [x] a\n* [ ] b', 'task'), 'a\nb');
});

test('ほかの種類のリストの記号は付け替える（二重にしない）', () => {
  assert.equal(toggleListMarker('- [ ] 項目', 'ul'), '- 項目');
  assert.equal(toggleListMarker('- 項目', 'task'), '- [ ] 項目');
  assert.equal(toggleListMarker('- 項目', 'ol'), '1. 項目');
  assert.equal(toggleListMarker('1. 項目', 'ul'), '- 項目');
  // 番号付きのタスク（GFM）もタスクとして扱う
  assert.equal(toggleListMarker('3. [x] 済み', 'task'), '済み');
  assert.equal(toggleListMarker('3. [x] 済み', 'ul'), '- 済み');
  assert.equal(toggleListMarker('- [x] 済み', 'ol'), '1. 済み');
  // 種類が混ざっているときは、すべてその種類にする
  assert.equal(toggleListMarker('- a\n1. b\nc', 'ul'), '- a\n- b\n- c');
});

test('字下げは残す', () => {
  assert.equal(toggleListMarker('  - 子', 'ol'), '  1. 子');
  assert.equal(toggleListMarker('\t- 子', 'ul'), '\t子');
  assert.equal(toggleListMarker('  本文', 'ul'), '  - 本文');
});

test('記号のように見えるが記号でないものは本文として扱う', () => {
  assert.equal(toggleListMarker('-記号の後に空白なし', 'ul'), '- -記号の後に空白なし');
  assert.equal(toggleListMarker('2026年の予定', 'ol'), '1. 2026年の予定');
});
