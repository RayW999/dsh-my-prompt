# 发布与社区收录检查清单

最近更新：2026-12-22 08:59 +08:00。版本 `0.2.0`，DSH `0.3.0-rc.4`，Node 24 / npm 11。
功能边界见 [AGENTS.md](../AGENTS.md)，路线见 [ROADMAP.md](../ROADMAP.md)。

## 已完成

- `npm run build` 重建 `client.js` 后工作树无差异（168,377 bytes）。
- `npm run check`：24 个必需文件、187 个语言键、185 个引用字符串通过。
- `npm test`：31/31 通过。Windows 沙箱里若遇到 `spawn EPERM`，用 `node --test --test-isolation=none tests/*.test.mjs`。
- desktop profile 的 `dsh-my-prompt` 依赖是 `link:C:/Users/Ray/Documents/deepseek-harness/default-workspace/dsh-my-prompt`；插件条目 `include:dsh-my-prompt` 为 `enabled` / `fiberPhase: active`；未登录 owner 请求 `/dsh-my-prompt/api/state` 返回 401。
- 截图：5 张**合成演示数据**的截图在 `assets/screenshots/`（`archive-overview.png`、`search-results.png`、`archive-overview-en.png`、`library-overview.png`、`hidden-manager.png`），由本地隔离 harness 用真实插件 UI 组件 + 合成 API 数据渲染，不读真实会话；`screenshots.json` 已写；两份 README 已加 Screenshots 段落。0.2.0 新增词库总览，并重生成全部旧截图。
- `CHANGELOG.md` 已加 `0.2.0` 条目；`package.json` 的 `files` 增加 `screenshots.json`、`CHANGELOG.md`，并把 `docs` 收窄为 `docs/DETAIL.md`（本清单不进 npm 包）。
- **npm 已发布**：`dsh-my-prompt@0.2.0` 于 2026-12-22T00:58:03.157Z（北京时间 2026-12-22 08:58:03）上线；`dist-tags.latest` = `0.2.0`。
  - registry 的 `versions` 含 `0.0.0-stage`、`0.1.0`、`0.1.1`、`0.2.0`；`latest` 指向 `0.2.0`，tarball 为 `https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.2.0.tgz`。
  - 验证：`npm pack dsh-my-prompt@0.2.0` 下载 1,124,859 bytes / 44 files（unpacked 1,558,649 bytes，shasum `ad1bab27e6598f5d7b157ea97fd935a9e3ce89fd`）；解包后 `node scripts/check.mjs` 通过，31/31 测试通过。
  - 干净 profile：临时 `DSH_HOME`，`dsh plugin --profile web add dsh-my-prompt@0.2.0` 成功（pnpm 11.28.5，4.3s）；`dsh --profile web --dump-config` 出现 `dsh-my-prompt`；随后 `remove` 成功，dump-config 不再出现该插件。两份 README 的 npm 安装说明已写 `@0.2.0`。
  - 发布注意：npm 11 在非交互 shell 里 EOTP 的 `authUrl` 会被打码；需要走网页验证流程，在浏览器打开完整链接后点 **Use security key** 并用 WebAuthn 确认。该链接约 5 分钟过期。
- 0.1.1 记录（保留）：`dsh-my-prompt@0.1.1` 于 2026-12-22T00:34:47.929Z 上线；tarball 913,251 bytes / 38 files，22/22 测试通过，干净 profile 安装验证通过。
- 0.1.0 首发记录（保留）：`dsh-my-prompt@0.1.0` 于 2026-12-21T17:27:16Z 上线，tarball 677,763 bytes，解包后 16/16 测试通过，干净 profile 安装验证通过。
- npm 登录：`hidewellray`；`dsh-my-prompt` 已被本账号发布。
- GitHub：公开仓库，MIT，创建于 2026-12-21T15:55:28Z；topics 含 `dsh-plugin`；`main` 为默认分支；`assets/icon.png` 512×512 PNG，raw URL 200。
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
    en: 'Archives the human prompts you sent across sessions in the current DeepSeek Harness profile into a local, read-only index with search, one-click copy, favorites, tags, notes, filters and Markdown/JSON export.'
    zh: '把当前 DeepSeek Harness profile 里各个会话发过的人工提示词收进本地只读档案，支持搜索、一键复制、收藏、标签、备注、筛选以及 Markdown / JSON 导出。'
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
