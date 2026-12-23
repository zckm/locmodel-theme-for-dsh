import Schema from '@deepseek-ai/schemastery';

// 主题可调参数：在 Plugin Manager / 设置里改本插件的配置即生效。
export const Config = Schema.object({
  codeFontSize: Schema.natural().min(10).max(24).default(14),
  codeFontFamily: Schema.string().default("'JetBrains Mono', 'Cascadia Mono', Consolas, monospace"),
  accent: Schema.string().default('#E47755'),
  button: Schema.string().default('#C85D3B'),
});

export function apply() {}