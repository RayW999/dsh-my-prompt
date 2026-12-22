# 发布与社区收录检查清单

最近更新：2026-12-22 13:15 +08:00。版本 `0.3.1`，DSH `0.3.0-rc.4`，Node 24 / npm 11。
功能边界见 [AGENTS.md](../AGENTS.md)，路线见 [ROADMAP.md](../ROADMAP.md)。

## 已完成

- `npm run build` 重建 `client.js` 后工作树无差异（199,851 bytes）。
- `npm run check`：26 个必需文件、226 个语言键、224 个引用字符串通过；同时校验 6 个内置中文包、仅注册 1 个 main slot 和 1 个侧栏入口。
- `npm test`：37/37 通过。Windows 沙箱里若遇到 `spawn EPERM`，用 `node --test --test-isolation=none tests/*.test.mjs`。
- 浏览器烟测（本地隔离 harness）：`smoke-library.mjs`、`smoke-packs.mjs`、`smoke-merge.mjs` 全部通过；`smoke-merge.mjs` 验证“我的提示词 → 我的提示词库 → 返回历史档案”。
- 截图：7 张**合成演示数据**的截图在 `assets/screenshots/`（`archive-overview.png`、`search-results.png`、`archive-overview-en.png`、`library-overview.png`、`packs-overview.png`、`pack-detail.png`、`hidden-manager.png`），由本地隔离 harness 用真实插件 UI 组件 + 合成 API 数据渲染，不读真实会话；`screenshots.json` 已写；两份 README 已加 Screenshots 段落。0.3.1 合并侧栏后已重生成全部截图。
- `CHANGELOG.md` 已加 `0.3.1` 与 `0.3.0` 条目；`package.json` 的 `files` 包含 `content`（6 个中文精选包）。
- **npm 已发布**：`dsh-my-prompt@0.3.1` 于 2026-12-22T05:12:35.597Z（北京时间 2026-12-22 13:12:35）上线；`dist-tags.latest` = `0.3.1`。
  - registry 的 `versions` 含 `0.0.0-stage`、`0.1.0`、`0.1.1`、`0.2.0`、`0.3.0`、`0.3.1`；`latest` 指向 `0.3.1`，tarball 为 `https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.3.1.tgz`。
  - 验证：`npm pack dsh-my-prompt@0.3.1` 下载 1,501,658 bytes / 56 files（unpacked 2,050,741 bytes，shasum `db7e979809a0ca6460c291d09100ed8c232aa7c6`）；解包后 `node scripts/check.mjs` 通过，37/37 测试通过。
  - 干净 profile：临时 `DSH_HOME`，`dsh plugin --profile web add dsh-my-prompt@0.3.1` 成功（pnpm 11.28.5，4.1s）；`dsh --profile web --dump-config` 出现 `dsh-my-prompt`；随后 `remove` 成功，dump-config 不再出现该插件。两份 README 的 npm 安装说明已写 `@0.3.1`。
  - 发布注意：npm 11 在非交互 shell 里 EOTP 的 `authUrl` 会被打码；需要走网页验证流程，在浏览器打开完整链接后点 **Use security key** 并用 WebAuthn 确认。该链接约 5 分钟过期。发布 0.3.1 前 npm CLI 登录过期，已通过 `npm login --auth-type=web` 重新登录为 `hidewellray` 后发布成功。
- **0.3.0 记录**：`dsh-my-prompt@0.3.0` 于 2026-12-22T05:04:22.878Z（北京时间 13:04:22）上线，是带两个侧栏入口的中间版本；随后 `0.3.1` 把词库并入“我的提示词”页，只保留一个侧栏入口。0.3.0 的 tarball 与干净 profile 安装也已验证（1.5 MB / 56 files）。
- 0.2.0 记录（保留）：`dsh-my-prompt@0.2.0` 于 2026-12-22T00:58:03.157Z 上线；tarball 1,124,859 bytes / 44 files，31/31 测试通过，干净 profile 安装验证通过。
- 0.1.1 记录（保留）：`dsh-my-prompt@0.1.1` 于 2026-12-22T00:34:47.929Z 上线；tarball 913,251 bytes / 38 files，22/22 测试通过，干净 profile 安装验证通过。
- 0.1.0 首发记录（保留）：`dsh-my-prompt@0.1.0` 于 2026-12-21T17:27:16Z 上线，tarball 677,763 bytes，解包后 16/16 测试通过，干净 profile 安装验证通过。
- npm 登录：`hidewellray`；`dsh-my-prompt` 已被本账号发布。
- GitHub：公开仓库，MIT，创建于 2026-12-21T15:55:28Z；topics 含 `dsh-plugin`；`main` 为默认分支；当前 HEAD `da57b27` 已推送；`assets/icon.png` 512×512 PNG，raw URL 200。
- awesome 条目草稿（`local/awesome-entry.yml`）用 `awesome-dsh-plugin` 的 `validateEntries` 本地校验：0 个问题（列表 2026-12-22 00:49 +08 的 main，68687cee，总 16809 条）；无同名/同功能条目（详见 `local/awesome-submission.md`）。
- SkillPie 提交入口已核实：Fork `skillpie/dsh-plugins` → 在 `dsh-plugins-plugin/plugins.json` 的 `entries` 加一条 → 提 PR（`dsh-featured` 的“申请收录”弹窗指引；仓库已有同类 PR #3）。条目已备在 `local/skillpie-entry.json`。

## 仍待办

### awesome-dsh-plugin：等仓库满 1 天

- 最早可投稿时间：**2026-12-22T15:55:28Z**，即北京时间 **2026-12-22 23:55:28**。现在还不能开 PR。
- 一个 PR 只新增一个文件：`data/plugins/RayW999__dsh-my-prompt.yml`；不要手改 README，不要加 `npm:` 字段，不要动其他条目。
- 已通过本地 `validateEntries` 的草稿：

  ```yaml
  url: https://github.com/RayW999/dsh-my-prompt
  name: RayW999/dsh-my-prompt
  category: session
  description:
    en: 'Archives the human prompts you sent across sessions in the current DeepSeek Harness profile into a local, read-only index with search, one-click copy, favorites, tags, notes, filters and Markdown/JSON export, plus a personal prompt library and bundled Chinese prompt packs.'
    zh: '把当前 DeepSeek Harness profile 里各个会话发过的人工提示词收进本地只读档案，支持搜索、一键复制、收藏、标签、备注、筛选以及 Markdown / JSON 导出；还有独立的个人提示词库和内置中文精选提示词包。'
  icon: https://raw.githubusercontent.com/RayW999/dsh-my-prompt/main/assets/icon.png
  ```

- 提交步骤与 PR 正文见 `local/awesome-submission.md`。
- 合并后更新 README 的“尚未提交到 awesome-dsh-plugin / not listed yet”文案。

### SkillPie 精选

- 索引：`https://skillpie.cn/api/plugins/index.json`（当前 profile 的 plugin-market 索引）；条目来自 npm。
- 提交：Fork `skillpie/dsh-plugins` → 修改 `dsh-plugins-plugin/plugins.json` 的 `entries` → PR；需要 GitHub 登录/授权，当前维护会话只被授权 push 本仓库。
- 准备条目：`local/skillpie-entry.json`（`package: dsh-my-prompt`、`title: 我的提示词`、`description`、`tags`、`homepage`、`author`、`category: session`、`descriptionEn`）。
- npm 已发布，前置条件已满足。

## 不要做

- 不要提前提 awesome PR（仓库年龄不够）。
- 不要用真实提示词/用户名/余额/私有仓库做截图或示例。
- 不要手改 awesome 列表生成的 README；一个 PR 只加自己的条目文件。
