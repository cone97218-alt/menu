// Unit checks for the batch tag cleaner (no DOM needed: stub doc/escapeHtml).
// Run with: npm test
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const code = fs.readFileSync(path.join(__dirname, '..', 'src', 'strip-tags.js'), 'utf8');

const sandbox = {
  console,
  doc: { createElement: () => ({}) },
  escapeHtml: (s) => String(s),
};
vm.createContext(sandbox);
vm.runInContext(code + '\n;globalThis.__exports = { parseStripTagGroups, stripTagBlocks };', sandbox);
const { parseStripTagGroups, stripTagBlocks } = sandbox.__exports;

let failures = 0;
function check(name, actual, expected) {
  if (actual === expected) {
    console.log(`ok   ${name}`);
    return;
  }
  failures += 1;
  console.log(`FAIL ${name}\n  expected: ${JSON.stringify(expected)}\n  actual:   ${JSON.stringify(actual)}`);
}

const parsed = parseStripTagGroups(`
# 注释行
// 也是注释
think
details
<状态栏> => </状态栏>
《设定》 -> 《/设定》
bad name
`);
check('rule count', parsed.groups.length, 4);
check('invalid count', parsed.invalid.length, 1);
check('first rule mode', parsed.groups[0].mode, 'name');
check('arrow rule label', parsed.groups[2].label, '<状态栏> … </状态栏>');

const src = [
  '开头',
  '<think class="x">思考内容</think>',
  '中间',
  '<details>',
  '折叠内容',
  '</details>',
  '<状态栏>状态文字</状态栏>',
  '《设定》设定块《/设定》',
  '结尾',
].join('\n');

const full = stripTagBlocks(src, parsed.groups, {});
check('all groups stripped', /think|details|状态栏|设定/.test(full.text), false);
check('match count', full.total, 4);
check('prose preserved', /开头/.test(full.text) && /中间/.test(full.text) && /结尾/.test(full.text), true);
check('removed chars', full.removedChars, src.length - full.text.length);

const shell = stripTagBlocks('<think>abc</think>tail', parseStripTagGroups('think').groups, { keepShell: true });
check('keep shell', shell.text, '<think></think>tail');

const unclosed = stripTagBlocks('head\n<think>abc\ndef', parseStripTagGroups('think').groups, { includeUnclosed: true });
check('unclosed tag cleared', unclosed.text, 'head\n');
check('unclosed counted', unclosed.total, 1);

const unclosedOff = stripTagBlocks('head\n<think>abc\ndef', parseStripTagGroups('think').groups, {});
check('unclosed untouched by default', unclosedOff.text, 'head\n<think>abc\ndef');
check('unclosed not counted', unclosedOff.total, 0);

const attr = stripTagBlocks('<THINK data-a="1">x</THINK >y', parseStripTagGroups('think').groups, {});
check('case insensitive with attributes', attr.text, 'y');

const multi = stripTagBlocks('<a>1</a>|b|<b>2</b>', parseStripTagGroups('a\nb').groups, {});
check('multiple groups', multi.text, '|b|');

const nested = stripTagBlocks('x<div>outer<div>inner</div></div>y', parseStripTagGroups('div').groups, {});
check('same-name nesting collapses', nested.text, 'xy');

check('empty config', parseStripTagGroups('').groups.length, 0);

console.log(failures === 0 ? '\nALL PASS' : `\n${failures} FAILURE(S)`);
process.exit(failures === 0 ? 0 : 1);
