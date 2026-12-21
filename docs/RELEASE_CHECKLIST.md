# 发布与社区收录检查清单

最近审计：2026-12-22 00:42 +08:00（UTC 2026-12-21 16:42）。审计基线：`main` @ `1051c23`，版本 `0.1.0`，DSH `0.3.0-rc.4`，Node 24 / npm 11。

这份清单只记录已经核对过的事实和还缺的步骤；功能边界见 [AGENTS.md](../AGENTS.md)，路线见 [ROADMAP.md](../ROADMAP.md)。

## 已通过

- `npm run build` 重建 `client.js` 后工作树无差异（84,621 bytes）。
- `npm run check`：19 个必需文件、98 个语言键、95 个引用字符串通过。
- `npm test`：16/16 通过。Windows 沙箱里若遇到 `spawn EPERM`，用 `node --test --test-isolation=none tests/*.test.mjs` 跑同一套测试。
- desktop profile 的 `dsh-my-prompt` 依赖是 `link:C:/Users/Ray/Documents/deepseek-harness/default-workspace/dsh-my-prompt`；插件条目 `include:dsh-my-prompt` 为 `enabled` / `fiberPhase: active`；未登录 owner 请求 `/dsh-my-prompt/api/state` 返回 401（路由已挂载且是 owner-only）。
- `npm pack --dry-run`：32 个文件（含本清单），tarball 123.4 kB，解包 309.9 kB。
- GitHub：公开仓库，MIT，创建于 2026-12-21T15:55:28Z；topics 含 `dsh-plugin`；`main` 为默认分支。
- 图标 `assets/icon.png` 是 512×512 PNG；`https://raw.githubusercontent.com/RayW999/dsh-my-prompt/main/assets/icon.png` 返回 200。
- 包名 `dsh-my-prompt` 在 npm registry 返回 404（2026-12-21 审计时可用）。`npm whoami` 未登录（ENEEDAUTH）。
- awesome 条目草稿已用 `awesome-dsh-plugin` 的 `validateEntries` 本地校验：0 个问题（16782 条条目中无同名重复）。

## 缺口与顺序

### 1. npm 发布（需要用户登录/确认）

- 还没有 npm 登录；`npm whoami` 为 `ENEEDAUTH`。发布前需要用户完成登录或提供发布方式，不要自行登录。
- 发布后先验证 registry：`registry.npmjs.org/dsh-my-prompt` 的 `dist-tags.latest` 是 `0.1.0` 且 `dist.tarball` 能下载；新包名第一次发布可能短暂只有 `0.0.0-stage` 或 tarball 404。
- 在一个干净 profile 里实测 `dsh plugin --profile <clean> add dsh-my-prompt@0.1.0`（pnpm 会忽略发布未满 24 小时的版本，必须写版本号；镜像可能滞后）。
- 发布成功后更新两份 README 的 Install / 安装状态段（“尚未发布 / not published yet”）和状态段。

### 2. 公开截图（尚无）

- 仓库只有 `assets/icon.png`，没有 `screenshots.json`，README 也没有截图。
- 需要 1–8 张**合成演示数据**的截图（不能用真实用户数据，也不能截取真实用户界面）。建议放在 `assets/screenshots/` 下，并在仓库根目录放 `screenshots.json`，例如：

  ```json
  ["assets/screenshots/archive.png", "assets/screenshots/organize.png"]
  ```

- 相对路径不能以 `/` 开头、不能含 `..`；市场优先用 `screenshots.json`，否则从 README 抽图。
- 同时在两份 README 里补 Screenshots 段落。

### 3. awesome-dsh-plugin（仓库满 1 天后）

- 最早可投稿时间：仓库创建满 1 天 = **2026-12-22T15:55:28Z**，即北京时间 **2026-12-22 23:55:28**。现在还不能开 PR。
- 一个 PR 只新增一个文件：`data/plugins/RayW999__dsh-my-prompt.yml`；不要手改 README，不要加 `npm:` 字段，不要动其他条目。
- 已通过本地 `validateEntries` 的草稿：

  ```yaml
  url: https://github.com/RayW999/dsh-my-prompt
  name: RayW999/dsh-my-prompt
  category: session
  description:
    en: 'Archives the human prompts you sent across sessions in the current DeepSeek Harness profile into a local, read-only index with search, one-click copy, favorites, tags, notes, filters and Markdown/JSON export.'
    zh: '把当前 DeepSeek Harness profile 里各个会话发过的人工提示词收进本地只读档案，支持搜索、一键复制、收藏、标签、备注、筛选以及 Markdown / JSON 导出。'
  icon: https://raw.githubusercontent.com/RayW999/dsh-my-prompt/main/assets/icon.png
  ```

- 重复检查（2026-12-21 的列表）：没有完全相同的条目。最近的重叠是：
  - `maxlee/dsh-prompt-manage`：输入框提示词面板（可搜索并填入草稿）+ 模型改写 + 侧边栏全量历史页（可复制）；没有收藏/标签/备注/筛选/导出。
  - `Noeau-AI/dsh-history-search`：跨会话全文搜索（搜的是整个会话归档，不只提示词），只读离线。
  - `1010231693/dsh-prompt-bar`：只列当前会话的提问，可复制、可跳转。
  - `chengrp/dsh-plugins#prompt-library`：本地提示词收藏夹（收集、标签、搜索、复用），不是历史档案。
  - 我们的差异：只归档当前 profile 里**人工发过的提示词**（跨会话），做收藏/标签/备注、筛选排序、完整原文复制、Markdown/JSON 导出，纯本地只读，不调用模型。PR 说明按这个口径写，别写营销词。

### 4. SkillPie 精选（当前 DSH plugin-market 的索引）

- 当前 profile 的 plugin-market 索引是 `https://skillpie.cn/api/plugins/index.json`（15 条，全部 `source.type: npm`）。
- 没找到公开的自助提交入口：索引 JSON 没有提交字段，`/api/plugins` 返回同一批；FAQ 和 sitemap 只有 skill；`/api/plugins/submit` 返回 404。
- 因此它看起来是 SkillPie 人工精选、从 npm 采集。可行路径是：先发 npm，再通过 dshmarket 的“申请收录插件”（默认指向 awesome-dsh-plugin contributing.md）或直接联系 SkillPie 询问收录；准备材料：npm 包名与版本、GitHub 仓库、标题/中英描述、分类、图标、截图。
- 这些都需要用户确认后再做。

## 不要做

- 不要提前提 awesome PR（仓库年龄不够）。
- 不要用真实提示词/用户名/余额/私有仓库做截图或示例。
- 不要在没有用户明确同意时登录 npm、发布、提 PR 或联系第三方。
