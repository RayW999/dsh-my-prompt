# dsh-my-prompt

<img src="assets/icon.png" width="96" alt="dsh-my-prompt 图标">

**给 DeepSeek Harness 用的本地提示词档案。** 把你在各个 DSH 会话里发过的提示词按会话收拢起来，支持跨会话搜索、逐条一键复制、收藏、标签、备注和导出。数据只在本机。

[English README](README.md) · [路线图](ROADMAP.md) · [功能详情](docs/DETAIL.md)

## 截图

以下截图使用合成演示数据，由真实的插件界面在本地隔离环境中渲染。

![提示词档案总览](assets/screenshots/archive-overview.png)

![搜索结果与命中高亮](assets/screenshots/search-results.png)

![已屏蔽管理](assets/screenshots/hidden-manager.png)

![英文界面](assets/screenshots/archive-overview-en.png)

## 功能介绍

- **自动归档**：读取当前 DSH profile 的所有会话，只收录人工发出的提示词（`user/message` 且 `source.kind === "user"`）；助手回复、工具结果、系统注入和子 Agent 的提示词不会混进来。
- **按会话分类**：左侧会话栏显示标题、工作区、提示词数和最近时间；右侧浏览当前会话或全部会话的提示词。
- **跨会话搜索**：字面量多关键词 AND 搜索，支持引号短语；命中词高亮。
- **每条都有常显的一键复制**：完整复制原文，保留换行、空格、代码和标点；不复制时间、标签等界面信息。
- **整理**：收藏 / 取消收藏、添加多个标签、写个人备注；支持工作区、最近 7/30/90 天、标签、只看收藏等筛选，并可按最新 / 最早 / 相关度排序。
- **屏蔽降噪**：可以屏蔽单条提示词或整个会话；被屏蔽项不进列表、搜索、统计和导出，可在“已屏蔽”面板恢复。会话被屏蔽后新提示词也保持隐藏。
- **导出**：按当前筛选结果导出 Markdown 或 JSON。
- **本地优先**：不调用外部模型，不上传提示词，不发遥测；会话日志只读，收藏/标签/备注存在插件自己的 DSH 存储域里。

## 安装

> 当前版本 `0.1.1`，在 Windows 上针对 DSH `0.3.0-rc.4` 开发和验证。代码仓库：[RayW999/dsh-my-prompt](https://github.com/RayW999/dsh-my-prompt)。已发布到 npm：[`dsh-my-prompt`](https://www.npmjs.com/package/dsh-my-prompt)（0.1.1）。

### 从 npm 安装

用下面的命令安装：

```sh
dsh plugin --profile desktop add dsh-my-prompt
```

也可以在 DSH 的插件管理器里安装。如果刚发布的版本还没被选到（pnpm 会忽略发布未满 24 小时的版本），请指定版本号：

```sh
dsh plugin --profile desktop add dsh-my-prompt@0.1.1
```

### 从本地目录安装

本地开发时，用 DSH 的插件管理器把这个目录作为本地 bundle 安装。

依赖：

- DSH 标准 Web/桌面 profile 自带的 `sessionQuery` 和 `webServer` 服务。
- 可选的 `storageDomain`：没有它时，浏览、搜索、复制、导出仍可用，但收藏/标签/备注会变成只读并显示提示。

安装后从侧边栏打开 **我的提示词**。新会话或新发的提示词会通过实时事件进入列表；点“刷新”可以完整重新扫描。

## 使用速览

| 操作 | 方法 |
| --- | --- |
| 搜索 | 在搜索框输入关键词；空格分隔表示同时包含，引号包住表示短语。`Ctrl/Cmd+K` 或 `/` 聚焦搜索，`Esc` 清空。 |
| 筛选 | 使用工作区、时间、标签下拉框或“只看收藏”。 |
| 一键复制 | 点卡片上的“复制”。按钮短暂变成“已复制”，同时弹出提示。 |
| 复制完整性 | 即使页面显示搜索高亮，剪贴板里也只有提示词原文。 |
| 整理 | 用卡片上的“收藏”“标签”“备注”。标签点“添加”或回车立即生效；备注点“保存”。 |
| 屏蔽降噪 | 点卡片上的“屏蔽此提示词”，或选中会话后点标题旁的“屏蔽这个会话”。被屏蔽项不进列表、搜索、统计和导出；从“已屏蔽”统计卡里恢复。 |
| 导出 | 顶部“导出” → Markdown 或 JSON，导出当前筛选结果。 |
| 打开原会话 | 点“打开原会话”，DSH 切换到对应会话。0.1 不保证滚动到具体消息。 |

### 留意

- 搜索只查提示词原文，不含标题、标签、备注；是字面匹配，不是模糊或语义搜索。
- 附件只统计数量，不展示内容，不随复制或导出携带；只有附件、没有文本的消息会禁用复制按钮。
- 同一条提示词出现在不同会话里会保留为两条记录，各自带会话信息。
- 分叉/回退继承来的事件会跳过，避免和源会话重复。
- 0.1 只覆盖当前 DSH profile。
- 屏蔽只影响插件里的显示：不会改会话日志。会话被屏蔽后，之后新增的提示词也会保持隐藏，直到取消屏蔽；提示词级和会话级是两层独立的屏蔽。
- 历史提示词可能包含敏感信息；数据虽只在本机，分享导出文件或截图前请先脱敏。

## 隐私与存储

- **真相来源**：DSH 会话日志，通过公开的 `ctx.sessionQuery` 读取；插件不会往任何会话写入事件。
- **派生索引**：保存在内存中，启动或刷新时可重建。
- **收藏 / 标签 / 备注**：DSH 存储域 `dsh_my_prompt` 的 `annotations` 表（通常在 `~/.dsh/storages/dsh_my_prompt.json`）；提示词级屏蔽标记也在这里，会话级屏蔽在同域的 `hidden_sessions` 表。
- **为后续预留**：同一存储域已声明 `library_items` 表，留给“我的提示词库”；0.1 还没有接入界面或 API。
- **网络**：API 为同源 `/dsh-my-prompt/api`，要求 owner 权限，不发起任何外部网络请求。

## 开发

```bash
npm install          # 只安装 esbuild 这一个开发依赖
npm run build        # 把 src/client/*.jsx 重新构建为 client.js
npm test             # Host 单元测试 + HTTP 集成测试
npm run check        # 清单、语言包、bundle 和注册检查
```

`client.js` 已提交到仓库，安装和更新插件时不需要执行构建。Host 是普通 ESM；界面部分用 JSX 编写，构建为单个 `window.__ModuleLoader__` 工厂，React 由 DSH 自带模块表提供。

```text
index.js                     Host：同步、实时事件、owner-only API、SSE
src/host/archive.js          纯函数：提取、会话归档、搜索、筛选、分页
src/host/annotations.js      收藏 / 标签 / 备注规则
src/host/storage.js          DSH storage domain schema
src/host/export.js           Markdown / JSON 导出
src/client/                  React 页面、卡片、图标、语言包、样式、API 封装
tests/                       node:test 单元测试和 HTTP 集成测试
```

## 状态和后续计划

- `0.1.1`：屏蔽单条提示词或整个会话，在“已屏蔽”面板恢复。
- `0.1.0`：历史归档、搜索、一键复制、收藏/标签/备注、导出、实时更新。
- 下一步：个人提示词库（0.2）、随包发布的精选提示词包（0.3）、更丰富的检索与批量操作（0.4）、工作流集成与多来源（0.5）。

具体模块边界、预留字段与社区投稿前检查见 [ROADMAP.md](ROADMAP.md)。代码仓库已经建立；截图与 awesome 投稿条目已准备好，本插件尚未提交到 `awesome-dsh-plugin`（需等仓库创建满 1 天）。

## 许可证

[MIT](LICENSE)
