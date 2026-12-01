# dsh-chat-process-colors

[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue.svg)](LICENSE)

只作用于 DeepSeek Harness（DSH）**对话（Chat）**视图的过程标签：思考、上下文注入、工具调用、命令、回合摘要、失败告警各给一色浅墨迹，行尾的路径、结果、代码块保持中性。轨迹（Trajectory）视图完全不受影响。

[English](README.en.md)

## 特性

- **类型级上色**：七个过程族，每族一个颜色。
- **工具调用细分**：读取、编辑/写入、命令、搜索分开，靠的是宿主本来就写在工具行上的 `data-variant`——不采集工具名，不写别人的 DOM。
- **只染标签**：只改头部图标和标签文字的颜色，摘要、文件路径、结果、代码保持原色。
- **自动适配主题**：最终墨迹是 `color-mix(in srgb, 你选的颜色 72%, var(--dsw-alias-label-secondary))`，浅色主题自动压暗、深色主题自动提亮。
- **设置里可改**：设置 →「对话过程配色」，11 个色块 + hex 输入、启用开关、三套预设、恢复默认，改完立即生效。
- **持久化**：存在本插件目录的 `palette.json`（可用配置项 `storePath` 改路径），浏览器缓存作为离线兜底。

## 安装

在 DSH 里打开 **插件 → 添加插件**，填入以下任意一种：

- **包名**：`dsh-chat-process-colors`；想锁版本就写 `dsh-chat-process-colors@0.1.1`。它会从当前 profile 配置的 npm 注册表解析。
- **仓库地址**：`github:zixiany/dsh-chat-process-colors`，或 `https://github.com/zixiany/dsh-chat-process-colors`。pnpm 会去 clone，所以机器上要有 `git` 且能访问 GitHub；公开仓库不需要账号。
- **本地目录**：把本目录克隆或复制到磁盘任意位置，在同一个对话框里选它，或调用 `install_bundle` 工具传入绝对路径。

如果标签颜色没有立刻变化，刷新一次页面。无构建步骤、无 npm 依赖。

## 颜色对照

| 类型 | 对话流里的锚点 | 默认 |
| --- | --- | --- |
| 思考 | `assistant-step` → `[data-variant="think"]` | `#7c5cc4` |
| 上下文注入 | `context` | `#2f8a6a` |
| 工具调用（兜底） | `tool-call` | `#b07a24` |
| 命令 | `command`、`command-input` | `#4f6a8f` |
| 回合摘要 | `turn-process`（`button[data-turn-process]`） | `#8a7458` |
| 失败 / 告警 | `turn-error`、`turn-max-tokens`、`model-retry` | `#c2504a` |
| 其它过程 | 压缩、系统提示、工作流、提问回复、未知 | `#6b7280` |
| 读取 | `tool-call` → `[data-variant="read"]` | `#3d7fa6` |
| 编辑 / 写入 | `tool-call` → `[data-variant="write"]` / `"edit"` | `#b5563f` |
| 命令（shell） | `tool-call` → `[data-variant="bash"]` | `#5a6b7d` |
| 搜索 | `tool-call` → `[data-variant="search"]` | `#2f7f8f` |

## 实现要点

- 每个 Chat 行包装都带 `data-chat-flow-kind`，过程标签是共享的 disclosure 头，带 `data-disclosure-row`；标签文字是头部的 `:nth-child(2) > :first-child > :first-child`。
- 客户端只注入一份自有样式表并按调色板重建，不改样式表以外的任何东西。
- 主机端提供一条 `/api/chat-process-colors/palette` 精确 Fetch 路由，整文件重写 `palette.json`；颜色键按格式校验，所以客户端以后加族不必改主机端。

## 数据与隐私

- 调色板只是展示配置，不写会话日志、不发模型提供方；不联网、不埋点。
- 主机端只写一个 JSON 文件，不删除任何其它文件。

## 限制

- 依赖宿主两个属性（`data-chat-flow-kind`、`data-disclosure-row`）与记录器的 `data-variant`；DSH 升级若改名会静默失效而不是把界面弄坏。
- 工具细分止于宿主给的分类；同族里的具体工具仍是族色。
- 失败行没有统一头部，退回到整行文字上色。
- 只做对话视图；输入框、轨迹账本是另外两个面。

## 开发

```
package.json        bundle 清单（dsh.bundle.patch + dsh.client）
cordis.patch.yml    插入的 row
index.js            主机端：调色板路由
client.js           客户端：样式生成、调色板存储、设置页
locale/*.json       插件管理器显示信息
docs/DETAIL.md      更细的中文说明
```

无构建步骤、无 npm 依赖，`client.js` 是交给 DSH 模块加载器的纯 JavaScript。

## 许可证

GPL-3.0-or-later。版权所有 (C) 2026 zixiany。见 [LICENSE](LICENSE)。