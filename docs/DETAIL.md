# 对话过程配色

只作用于 **对话（Chat）** 视图里的“过程标签”，不上底色：把「思考 / 上下文注入 / 工具调用 / 命令 / 回合摘要 / 失败告警 / 其它」这七类标签的文字和前置图标换成各自的浅色墨迹。轨迹（Trajectory）视图完全不受影响。

## 上色的是哪一块

对话里每个过程行都由宿主的共享 `DisclosureRow` 渲染，它的 DOM 有稳定标记：

```
[data-chat-flow-kind="context"]         ← 行包装（ChatNodeSeat 写入）
  └ [data-disclosure-row]               ← 过程行头部
      ├ :first-child                    ← 图标
      └ :nth-child(2) > :first-child > :first-child   ← 标签文字
```

插件只给这两处上色，所以行尾的路径、摘要、结果、代码块都保持原来的中性色。时间轴摘要（`button[data-turn-process]`）直接给按钮上色。失败类没有统一头部，就退回到整行文字上色。

## 七个类型与默认色

| 类型 | 对应 | 默认 |
|---|---|---|
| 思考 | `assistant-step` 里的 `[data-variant="think"]` | `#7c5cc4` 紫 |
| 上下文注入 | `data-chat-flow-kind="context"` | `#2f8a6a` 绿 |
| 工具调用 | `data-chat-flow-kind="tool-call"`（读取/编辑/命令等都算） | `#b07a24` 琥珀 |
| 命令 | `command`、`command-input` | `#4f6a8f` 蓝灰 |
| 回合摘要 | `turn-process` | `#8a7458` 暖棕 |
| 失败 / 告警 | `turn-error`、`turn-max-tokens`、`model-retry` | `#c2504a` 珊瑚 |
| 其它过程 | 压缩、系统提示、工作流、提问回复、未知等 | `#6b7280` 灰 |

### 工具调用细分

宿主的工具行自己带 `data-variant`（`read / write / edit / bash / search / code / others`），所以再往下分一层不需要采集工具名：

| 细分 | `data-variant` | 默认 |
|---|---|---|
| 读取 | `read` | `#3d7fa6` 深蓝 |
| 编辑 / 写入 | `write`、`edit` | `#b5563f` 砖红 |
| 命令（shell） | `bash` | `#5a6b7d` 石板 |
| 搜索 | `search` | `#2f7f8f` 青 |
| 其它工具 | 其余（含 `code`、`others`） | 沿用上面的“工具调用”色 |

注意这层只在 `tool-call` 行内生效，不会影响思考行（它也用 `data-variant="think"`）或命令卡片（`data-variant="others"`）。

实际墨迹 = `color-mix(in srgb, 你选的颜色 72%, 二级文字色)`，所以浅色主题下会自动压暗保证可读，深色主题下会提亮。

## 设置

设置 →「对话过程配色」：

- 七行色块（点色块或改 hex 即时生效）；
- 启用开关；
- 三套预设：糖果 / 纸灰 / 高对比；
- 恢复默认；
- 底部显示保存状态。

配色保存在插件目录的 `palette.json`（可用插件配置项 `storePath` 改路径），浏览器另留一份 localStorage 缓存；Host 读不到时显示「仅本地暂存」。

## 边界

- 只做类型级：读取、编辑、命令目前都归在「工具调用」这一色里（对话的 DOM 不带工具名，想细分得另想办法）。
- 只改颜色，不改字号、字重、行高、背景与交互。
- 依赖宿主两个属性：`data-chat-flow-kind`（行）与 `data-disclosure-row`（标签头）。DSH 升级若改名，效果会静默失效而不是报错，改一行选择器即可恢复。
- 用户消息、助手正文不参与上色（它们是内容，不是过程标签）。