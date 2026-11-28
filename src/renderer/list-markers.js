// 記法ボタン（箇条書き・番号付きリスト・タスクリスト）の行頭の記号の切り替え
// ・選んだ行がすべてその種類なら記号を外し、そうでなければその種類の記号にする
// ・ほかの種類のリストの記号があれば付け替える（以前は外さずに足していたので「- - [ ] 項目」「1. - 項目」になった）
// ・行頭の字下げは、付けるときも外すときも残す

// 字下げ・記号（- * + または 1. 1)）・チェックボックス（GFM では番号付きリストの項目もタスクにできる）
const MARKER = /^([ \t]*)(?:(?:[-*+]|(\d{1,9})[.)])[ \t]+(\[[ xX]\][ \t]+)?)?/;

/** 行のリストの種類（'ul' | 'ol' | 'task' | null）・字下げ・記号の後ろの本文 */
function parse(line) {
  const m = MARKER.exec(line);
  const marked = m[0].length > m[1].length;
  const kind = !marked ? null : m[3] ? 'task' : m[2] !== undefined ? 'ol' : 'ul';
  return { kind, indent: m[1], body: line.slice(m[0].length) };
}

const PREFIX = {
  ul: () => '- ',
  ol: (i) => `${i + 1}. `,
  task: () => '- [ ] ',
};

/**
 * @param {string} text 選んだ行（改行区切り）
 * @param {'ul' | 'ol' | 'task'} kind
 * @returns {string} 切り替えた後の行
 */
export function toggleListMarker(text, kind) {
  const lines = text.split('\n').map(parse);
  const allHave = lines.every((l) => l.kind === kind);
  return lines.map((l, i) => (allHave ? l.indent + l.body : l.indent + PREFIX[kind](i) + l.body)).join('\n');
}
