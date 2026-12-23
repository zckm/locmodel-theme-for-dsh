# dsh-theme-locmodel

DeepSeek Harness 的主题插件：把界面配色复刻为 [LocModel](https://locmodel.com) 内置的「Claude 暖色主题」。

纯客户端主题层，无 Host 逻辑、无配置项；卸载即恢复默认主题。

## 做法

- 通过主题服务的 `overrideTokens` 叠加一层 token 覆盖：14 个 `--dsw-*` 主题 token 各给 `{ light, dark }` 两个值，浅色/深色偏好下都保持 LocModel 原色。
- 额外注入一条样式，把聊天框发送按钮换成 LocModel `.btn.primary` 的式样（陶土色底、白字、8px 圆角、悬停加深）。

调色板逐字取自 LocModel 安装程序内嵌的 `styles.css`（`:root` 与 `:root[data-theme="dark"]` 两块），原件见 [docs/locmodel-styles.css](docs/locmodel-styles.css)。

## 调色板

| 用途 | 浅色 | 深色 | LocModel 变量 |
| --- | --- | --- | --- |
| 应用背景 | `#FAF9F5` | `#1C1B19` | `--bg` |
| 一级表面 | `#FFFFFF` | `#292825` | `--card` |
| 二级表面 | `#F5F3EE` | `#22211F` | `--sunk` |
| 浮层 | `rgba(250,249,245,.82)` | `rgba(28,27,25,.85)` | `--overlay` |
| 主边框 | `#EAE5DC` | `#393733` | `--line` |
| 强边框 | `#D9D5C8` | `#4B4843` | `--line-2` |
| 品牌强调 | `#E47755` | `#E47755` | `--clay` |
| 主文字 | `#333333` | `#ECEAE4` | `--text` |
| 次文字 | `#5E5D59` | `#BEBAB1` | `--text-2` |
| 错误 | `#A3352B` | `#F29185` | `--red-ink` |
| 闲置 | `#858078` | `#918C83` | `--text-3` |
| 成功 | `#3E7A5F` | `#84C9A6` | `--fast-ink` |
| 警告 | `#9A6A2A` | `#E3AD62` | `--ok-ink` |
| 侧栏 | `#F0EEE6` | `#232220` | `--side` |
| 发送按钮 | `#C85D3B`（悬停 `#A94E2F`） | 同左 | `--clay-btn` |

## 重装恢复

DSH 本体无需改动。重装系统/重装 DSH 后：

1. 克隆本仓库，Plugins → Add plugin 选本目录（或 `install_bundle` 指本目录）。
2. 在 profile 的 `cordis.patch.yml`（`<用户>/.dsh/profiles/<profile>/`）补回配置：

```yaml
# 主题行（可选，覆盖默认值）
- id: dsh-theme-locmodel
  name: "@local/dsh-theme-locmodel"
  config:
    codeFontSize: 14
# llm-pi-ai 行 providers 下的模型条目（自定义路由需声明，否则截图/读图与推理档不可用）
#   models:
#     - id: <你的模型id>
#       input: [text, image]
#       reasoningEfforts: { low: low, medium: medium, high: high }
```

## 可调参数

插件声明了 Config，在 Plugin Manager / 设置里改本插件配置即生效：

| 参数 | 范围 / 默认 | 作用 |
| --- | --- | --- |
| `codeFontSize` | 10–24，默认 14 | 代码块字号（px） |
| `codeFontFamily` | `'JetBrains Mono', 'Cascadia Mono', Consolas, monospace` | 代码块字体族 |
| `accent` | 颜色，默认 `#E47755` | 品牌强调色（`--dsw-alias-brand-primary`） |
| `button` | 颜色，默认 `#C85D3B` | 发送按钮底色；悬停自动压暗 18% |

## 安装

- DSH 界面：**Plugins → Add plugin**，选本目录。
- 或命令行/代理：`plugin_manager` 的 `install_bundle`，`target` 为本目录绝对路径。

## 已知限制

- 发送按钮的样式钩子是 InputBar CSS module 的类名哈希（当前构建为 `GRgSLq_primary`）。DSH 升级后哈希可能变化，届时该条按钮样式会静默失效，token 覆盖不受影响；需按新哈希更新 `client.js`。
- token 覆盖层叠加在当前主题之上，不注册可选主题；浅色/深色由系统或用户偏好决定，但颜色始终是 LocModel 的。