import Schema from '@deepseek-ai/schemastery';

// 主题可调参数：在设置 → LocModel theme 面板里改即生效。
// 字段必须 .volatile()：settings 的 mutate 只接受 volatile 字段（就地更新，不重启）。
export const Config = Schema.object({
  codeFontSize: Schema.natural().min(10).max(24).default(14).volatile(),
  codeFontFamily: Schema.string().default("'JetBrains Mono', 'Cascadia Mono', Consolas, monospace").volatile(),
  accent: Schema.string().default('#E47755').volatile(),
  button: Schema.string().default('#C85D3B').volatile(),
});

export function apply() {}