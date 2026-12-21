# dsh-my-prompt roadmap

这份路线图把“历史提示词档案”作为稳定的地基，后续功能按模块叠加，不重写已有数据，也不改变会话日志只读的原则。

## 0.1 — 现在这一版

- 归档当前 profile 所有会话中的人工提示词（不含子 Agent / 系统注入）。
- 按会话分组浏览，支持关键词 AND 搜索、命中高亮，以及工作区 / 时间 / 标签 / 收藏筛选。
- 每条提示词常显 **一键复制**，复制完整原文并给出反馈。
- 收藏、标签、备注，本地持久化；明暗主题、中英文、窄屏、加载 / 空 / 错误状态。
- 导出 Markdown / JSON；实时更新；打开原会话。
- 为下一阶段预留：`library_items` 存储表、Host 查询层与 Client 组件边界。

## 0.2 — 屏蔽与降噪（noise reduction）

先于提示词库单独发布；只影响插件档案，不写会话日志。

- 提示词卡片“屏蔽此提示词”；选中会话标题旁“屏蔽这个会话”。
- 被屏蔽的提示词/会话默认从列表、搜索、统计和导出中排除；统计区显示“已屏蔽 N”。
- 可恢复：“已屏蔽”管理入口查看并取消；会话屏蔽后新提示词也保持隐藏；取消后重新出现。
- 两层独立：提示词级 `hidden` 标记 + 会话级 `hidden_sessions` 表；取消一层不自动恢复。
- 数据：`annotations.hidden?: boolean`、`hidden_sessions` 表；storage domain 保持 version 1（加法变更，无需迁移）。

## 0.3 — 我的提示词库（personal prompt library）

目标：让用户能**主动建立和保存自己的提示词库**，与“已经发过的历史”区分开。

- 新页面/标签页：“我的提示词库”或“收藏夹”。
- 新建提示词：标题、正文、分类、标签、备注、收藏。
- 从历史卡片“保存到提示词库”，可保留来源会话与时间，但正文是独立快照；之后改库里的内容不会影响历史。
- 分类（一个提示词一个分类）和标签（多个）分开；已有标签可复用。
- 搜索、收藏筛选、分类筛选；每条一键复制。
- 导出 / 导入 JSON，便于备份和换机；也支持 Markdown 导出。
- 数据：既有 `library_items` 表启用；`category`、`tags`、`favorite`、`note` 字段已在 schema 中预留。新增路由：`GET/POST/DELETE /api/library`，`POST /api/library/from-prompt`。
- 边界：不自动发送到输入框，不改写历史记录；是否“复制到输入框”留给后续版本，且必须由用户明确触发。

## 0.4 — 精选提示词包（curated packs）

对应“把比较好的提示词做好分类整理后放到包里”的设想。

- 插件仓库内置静态精选包，例如 `content/packs/<pack-id>.json`；随 npm 包升级推送新版本，不需要用户手动导入。
- 每个包带：`id`、版本、名称、简介、语言、分类、标签、条目列表。
- 包内容只读；用户可“导入到我的提示词库”，生成可编辑的个人副本；也可以直接浏览和复制。
- 支持包内搜索和分类；页面增加“精选”入口。
- 包来源与本地库通过 `sourcePack: { id, version, itemId }` 关联，后续包更新时提示可更新副本，不覆盖用户改过的内容。
- `library_items` schema 在 0.3 词库落地时以可选字段加入 `source` / `sourcePack`；加法变更不需要 storage domain 版本迁移。

## 0.5 — 更顺手的检索与整理

- 查询语法：排除词 `-word`、标签筛选 `tag:xxx`、按会话或时间范围过滤。
- 搜索范围选项：原文 / 备注 / 标签 / 全部。
- 合并重复提示词视图：把跨会话重复的同一内容折叠为一条，同时保留所有出现位置和复制/跳转入口。
- 批量选择（收藏、打标签、复制、导出）。
- 复制本会话全部提示词、复制整个筛选结果（明确提示数量）。
- 首次索引进度、后台增量索引、超大历史下的性能优化；必要时将派生索引改为可重建的全文索引，但会话日志仍是唯一真相。

## 0.6 — 工作流集成与多来源

- 可选“填入输入框/发送到会话”动作：明确预览、用户确认，默认不自动发送。
- 可选的 Agent 只读工具：例如按关键词检索历史提示词，便于当前会话复用；需用户显式启用并在结果里带时间、会话来源。
- 多 profile 汇总（需要跨 profile 读取边界与授权方案，不会默认打开）。
- 外部导入适配器：其他 harness 的导出格式通过独立 adapters 接入；DSH 专属核心不引入外部依赖。
- 独立的本地 MCP 服务作为更长期方向：先让本插件的数据模型稳定，再评估与 longmemory 等本地服务协同，而不是把两者硬绑在一起。

## 模块边界（为后续版本留的口子）

```text
index.js                     Host 编排、鉴权、路由、SSE 广播
src/host/archive.js          纯函数：提取、会话归档、搜索、过滤、统计、分页
src/host/annotations.js      提示词元数据规则（收藏/标签/备注）
src/host/storage.js          storage domain schema（annotations + 预留 library_items）
src/host/export.js           Markdown / JSON 导出
src/client/App.jsx           页面状态、筛选、数据加载
src/client/PromptCard.jsx    卡片、复制、编辑交互
src/client/Icons.jsx 等     样式、图标、文案、API 封装
```

未来新增模块时：

1. Host 端每个领域（提示词库、精选包）一个模块，路由只做请求校验和调用编排。
2. Client 端用子页面/标签切换，不把新状态塞进现有提示词卡片；卡片与复制逻辑保持复用。
3. 新数据只写入 storage domain 的新表或通过版本迁移扩展；不写回会话日志。
4. 所有新增读取仍走 owner-only 的同源路由；不引入默认网络请求、遥测或外部模型调用。

## 社区投稿前检查

- [x] 仓库已创建：[RayW999/dsh-my-prompt](https://github.com/RayW999/dsh-my-prompt)；`package.json` 已填 `repository` / `homepage` / `bugs`。
- [x] Git 仓库加上 `dsh-plugin` topic（见仓库页面）。
- [x] 用合成演示数据制作公开截图（不截取真实用户数据或真实界面），写进 README 与 `screenshots.json`。
- [ ] 用干净 profile 实测安装与卸载（npm 发布后）。详见 `docs/RELEASE_CHECKLIST.md`。
- 仓库创建于 2026-12-21T15:55:28Z，至少满 1 天后才能投稿（最早 2026-12-22T15:55:28Z，北京时间 23:55:28）。
- 投稿时只改 `data/plugins/<owner>__dsh-my-prompt.yml`，不要手改自动生成的 README。
- 按 awesome 列表当前贡献指南核对图标（GitHub 托管的位图 PNG）、描述（单行、句号结尾）、分类（暂定 `session`）以及是否与已有插件差异化。
