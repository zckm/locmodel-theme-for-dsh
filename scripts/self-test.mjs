// 假 ctx 自测：验证 client.js 的 apply 在配置变更（effect 重跑或订阅回调）后更新 token 与按钮样式。
const store = { codeFontSize: 14, codeFontFamily: "'JetBrains Mono', 'Cascadia Mono', Consolas, monospace", accent: '#E47755', button: '#C85D3B' };
const field = (name) => ({ get: () => store[name] });
const config = { codeFontSize: field('codeFontSize'), codeFontFamily: field('codeFontFamily'), accent: field('accent'), button: field('button') };
const tokenCalls = [];
const effects = [];
const styles = [];
const listeners = [];
globalThis.window = { __ModuleLoader__: { load(def) { globalThis.__def = def; } } };
globalThis.document = {
  createElement: () => { const s = { dataset: {}, textContent: '', remove() {} }; styles.push(s); return s; },
  head: { appendChild() {} },
};
const ctx = {
  theme: { overrideTokens: (src, tokens) => { tokenCalls.push(tokens); return () => {}; } },
  configForms: { get: () => ({ getSnapshot: () => ({ value: {}, revision: 1 }), subscribe: (fn) => { listeners.push(fn); return () => {}; } }) },
  slots: { inject: () => () => {}, register: () => {} },
  remote: { settings: { mutate: async () => ({ ok: true }) } },
  effect: (fn) => { effects.push(fn); return fn(); },
};
await import('../client.js');
const mod = globalThis.__def.factory(() => ({}));
mod.apply(ctx, config);
const size1 = tokenCalls.at(-1)['--dsw-font-markdown-code-block-font-size'].light;
const btn1 = styles[0].textContent;
store.codeFontSize = 20;
store.button = '#123456';
for (const fn of listeners) fn();
for (const fn of effects) fn();
const size2 = tokenCalls.at(-1)['--dsw-font-markdown-code-block-font-size'].light;
const btn2 = styles[0].textContent;
console.log(JSON.stringify({ size1, size2, btn1HasOld: btn1.includes('#C85D3B'), btn2HasNew: btn2.includes('#123456'), font2HasNew: styles[1].textContent.includes('20px'), tokenCalls: tokenCalls.length, listeners: listeners.length }));