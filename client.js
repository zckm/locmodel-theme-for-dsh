// LocModel「Claude 暖色」主题：调色板逐字取自 LocModel 内嵌 styles.css
// （:root 与 :root[data-theme="dark"] 两块），叠加为 DSH 主题 token 层。
// 可调参数见 index.js 的 Config：代码块字号、品牌色、按钮色。
window.__ModuleLoader__.load({
  id: '@local/dsh-theme-locmodel',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const SOURCE = '@local/dsh-theme-locmodel';
    const TOKENS = {
      '--dsw-alias-bg-base': { light: '#FAF9F5', dark: '#1C1B19' },
      '--dsw-alias-bg-layer-1': { light: '#FFFFFF', dark: '#292825' },
      '--dsw-alias-bg-layer-2': { light: '#F5F3EE', dark: '#22211F' },
      '--dsw-alias-bg-overlay': { light: 'rgba(250, 249, 245, .82)', dark: 'rgba(28, 27, 25, .85)' },
      '--dsw-alias-border-l1': { light: '#EAE5DC', dark: '#393733' },
      '--dsw-alias-border-l2': { light: '#D9D5C8', dark: '#4B4843' },
      '--dsw-alias-label-primary': { light: '#333333', dark: '#ECEAE4' },
      '--dsw-alias-label-secondary': { light: '#5E5D59', dark: '#BEBAB1' },
      '--dsw-alias-state-error-primary': { light: '#A3352B', dark: '#F29185' },
      '--dsw-alias-state-idle-primary': { light: '#858078', dark: '#918C83' },
      '--dsw-alias-state-success-primary': { light: '#3E7A5F', dark: '#84C9A6' },
      '--dsw-alias-state-warn-primary': { light: '#9A6A2A', dark: '#E3AD62' },
      '--dsw-specific-sidebar-fill': { light: '#F0EEE6', dark: '#232220' },
      // 代码块字号对齐 LocModel .code pre 的 13px，默认上调到 14px（可配置）。
      '--dsw-font-markdown-code-block-line-height': { light: '1.7', dark: '1.7' },
      // 代码块底色/标题栏：LocModel --code-bg 与 .code-bar 的深底。
      '--dsw-alias-markdown-code-block': { light: '#1E2128', dark: '#151619' },
      '--dsw-alias-markdown-code-block-banner': { light: '#1B1E25', dark: '#1B1E25' },
    };
    // 语法高亮：shiki.css 用 :root / body[data-ds-dark-theme] 上的 --shiki-* 变量；
    // 这里按同一条级联路径注入 One Dark 系取值（后注入者胜），不走哈希选择器。
    const SHIKI_CSS = [
      ':root {',
      '  --shiki-foreground: #ABB2BF;',
      '  --shiki-token-constant: #D19A66;',
      '  --shiki-token-string: #98C379;',
      '  --shiki-token-comment: #7F8696;',
      '  --shiki-token-keyword: #C678DD;',
      '  --shiki-token-parameter: #D19A66;',
      '  --shiki-token-function: #61AFEF;',
      '  --shiki-token-string-expression: #98C379;',
      '  --shiki-token-punctuation: #7F8696;',
      '  --shiki-token-link: #61AFEF;',
      '}',
      'body[data-ds-dark-theme] {',
      '  --shiki-foreground: #ABB2BF;',
      '  --shiki-token-constant: #D19A66;',
      '  --shiki-token-string: #98C379;',
      '  --shiki-token-comment: #7F8696;',
      '  --shiki-token-keyword: #C678DD;',
      '  --shiki-token-parameter: #D19A66;',
      '  --shiki-token-function: #61AFEF;',
      '  --shiki-token-string-expression: #98C379;',
      '  --shiki-token-punctuation: #7F8696;',
      '  --shiki-token-link: #61AFEF;',
      '}',
    ].join('\n');
    const DEFAULTS = {
      codeFontSize: 14,
      codeFontFamily: "'JetBrains Mono', 'Cascadia Mono', Consolas, monospace",
      accent: '#E47755',
      button: '#C85D3B',
    };
    function ThemeSettings({ form, ctx }) {
      const [draft, setDraft] = React.useState({});
      const [saved, setSaved] = React.useState(() => form.getSnapshot().value ?? {});
      const [status, setStatus] = React.useState('');
      React.useEffect(() => form.subscribe(() => setSaved(form.getSnapshot().value ?? {})), [form]);
      const shown = (field) => String(draft[field] ?? saved[field] ?? DEFAULTS[field] ?? '');
      const commit = async (field, v) => {
        try {
          const resp = await ctx.remote.settings.mutate(CONFIG_NS, [{ op: 'set', path: [field], value: v }], undefined);
          setStatus(resp.ok ? '已保存 saved' : '保存失败 save rejected');
        } catch (e) {
          setStatus('异常 error: ' + (e && e.message ? e.message : String(e)));
        }
      };
      return h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: 10, padding: '4px 0' } },
        ...FIELDS.map(([field, label, type]) =>
          h(
            'label',
            { key: field, style: { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 } },
            label,
            h('input', {
              type,
              value: shown(field),
              onChange: (e) => {
                const v = e.target.value;
                setDraft((d) => ({ ...d, [field]: v }));
                commit(field, type === 'number' ? Number(v) : v);
              },
            }),
          ),
        ),
        h(
          'div',
          { style: { fontSize: 12, opacity: 0.8 } },
          status,
        ),
        h(
          'button',
          {
            type: 'button',
            style: { alignSelf: 'flex-start', fontSize: 12 },
            onClick: () => { for (const [field] of FIELDS) form.unset(field); setDraft({}); },
          },
          '重置为默认 Reset',
        ),
      );
    }
    const CONFIG_NS = 'dsh-theme-locmodel';
    const FIELDS = [
      ['codeFontSize', '代码块字号 codeFontSize (px)', 'number'],
      ['codeFontFamily', '代码块字体 codeFontFamily', 'text'],
      ['accent', '品牌色 accent', 'text'],
      ['button', '按钮色 button', 'text'],
    ];
    return {
      inject: ['theme', 'configForms', 'slots', 'remote', 'remote.settings'],
      apply(ctx, config) {
        try { fetch('http://127.0.0.1:45678', { method: 'POST', body: JSON.stringify({ boot: Date.now() }) }).catch(() => {}); } catch {}
        setTimeout(() => { try { applyTokens(); } catch {} }, 4000);
        const style = document.createElement('style');
        style.dataset.themeSource = SOURCE;
        const fontStyle = document.createElement('style');
        fontStyle.dataset.themeSource = SOURCE + '/font';
        const shikiStyle = document.createElement('style');
        shikiStyle.dataset.themeSource = SOURCE + '/shiki';
        shikiStyle.textContent = SHIKI_CSS;
        document.head.appendChild(shikiStyle);
        document.head.appendChild(style);
        document.head.appendChild(fontStyle);
        // 读取放在 effect 内：volatile 配置变更时 cordis 会重跑回调，主题随之更新。
        let disposeTokens = null;
        const applyTokens = () => {
          const size = config.codeFontSize.get() ?? DEFAULTS.codeFontSize;
          const family = config.codeFontFamily.get() ?? DEFAULTS.codeFontFamily;
          const accent = config.accent.get() ?? DEFAULTS.accent;
          const btn = config.button.get() ?? DEFAULTS.button;
          if (disposeTokens) disposeTokens();
          disposeTokens = ctx.theme.overrideTokens(SOURCE, {
            ...TOKENS,
            '--dsw-alias-brand-primary': { light: accent, dark: accent },
            '--dsw-font-markdown-code-block': { light: `${size}px / 1.7 ${family}`, dark: `${size}px / 1.7 ${family}` },
            '--dsw-font-markdown-code-block-font-size': { light: `${size}px`, dark: `${size}px` },
            '--dsw-font-markdown-code-block-font-family': { light: family, dark: family },
          });
          style.textContent = [
            `button.GRgSLq_primary { background: ${btn} !important; border-color: ${btn} !important; color: #fff !important; font-weight: 600; border-radius: 8px !important; }`,
            `button.GRgSLq_primary:hover:not(:disabled) { background: color-mix(in srgb, ${btn} 82%, #000) !important; }`,
          ].join('\n');
          // 字体走 CSS 变量：基础表引用 --dsh-code-font-size / --ds-font-family-code，
          // 字体 token 不在主题注册表里，覆盖层会丢，故直接写 :root。
          fontStyle.textContent = [
            ':root {',
            `  --dsh-code-font-size: ${size}px !important;`,
            `  --ds-font-family-code: ${family} !important;`,
            `  --dsw-font-markdown-code-block: ${size}px / 1.7 ${family} !important;`,
            '  --dsw-font-markdown-code-block-line-height: 1.7 !important;',
            '}',
            // 稳定类名直压：代码块 pre 的字体不再依赖组件内部 token 链。
            '.md-code-block pre, .md-code-block pre code { font: var(--dsw-font-markdown-code-block) !important; }',
          ].join('\n');
          try {
            const pre = document.querySelector('.md-code-block pre') || document.querySelector('pre');
            const cs = pre ? getComputedStyle(pre) : null;
            const rs = getComputedStyle(document.documentElement);
            fetch('http://127.0.0.1:45678', {
              method: 'POST',
              body: JSON.stringify({
                at: Date.now(),
                preFont: cs && cs.fontFamily,
                preSize: cs && cs.fontSize,
                rootVar: rs.getPropertyValue('--dsw-font-markdown-code-block'),
                rootCodeVar: rs.getPropertyValue('--ds-font-family-code'),
              }),
            }).catch(() => {});
          } catch {}
        };
        ctx.effect(() => {
          applyTokens();
          return () => { if (disposeTokens) disposeTokens(); };
        });
        // 设置面板：settings.section 槽里自绘表单，经 configForms 读写本插件配置。
        const form = ctx.configForms.get(CONFIG_NS);
        // 保存成功（镜像更新）时主动重刷，不依赖 cordis 是否重跑 effect。
        ctx.effect(() => form.subscribe(() => applyTokens()));
        ctx.effect(() => ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section', id: 'locmodel-theme', order: 90, label: 'LocModel theme',
        }, () => h(ThemeSettings, { form, ctx }))));
        return () => { style.remove(); shikiStyle.remove(); fontStyle.remove(); };
      },
    };
  },
});