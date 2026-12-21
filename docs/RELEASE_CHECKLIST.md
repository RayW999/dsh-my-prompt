# 发布与社区收录检查清单

最近更新：2026-12-22 01:20 +08:00（UTC 17:20）。版本 `0.1.0`，DSH `0.3.0-rc.4`，Node 24 / npm 11。
功能边界见 [AGENTS.md](../AGENTS.md)，路线见 [ROADMAP.md](../ROADMAP.md)。

## 已完成

- `npm run build` 重建 `client.js` 后工作树无差异（84,621 bytes）。
- `npm run check`：19 个必需文件、98 个语言键、95 个引用字符串通过。
- `npm test`：16/16 通过。Windows 沙箱里若遇到 `spawn EPERM`，用 `node --test --test-isolation=none tests/*.test.mjs`。
- desktop profile 的 `dsh-my-prompt` 依赖是 `link:C:/Users/Ray/Documents/deepseek-harness/default-workspace/dsh-my-prompt`；插件条目 `include:dsh-my-prompt` 为 `enabled` / `fiberPhase: active`；未登录 owner 请求 `/dsh-my-prompt/api/state` 返回 401（路由已挂载且是 owner-only）。
- 截图：3 张**合成演示数据**的截图在 `assets/screenshots/`（`archive-overview.png`、`search-results.png`、`archive-overview-en.png`），由本地隔离 harness 用真实插件 UI 组件 + 合成 API 数据渲染，不读真实会话；`screenshots.json` 已写；两份 README 已加 Screenshots 段落。
- `CHANGELOG.md` 已加；`package.json` 的 `files` 增加 `screenshots.json`、`CHANGELOG.md`，并把 `docs` 收窄为 `docs/DETAIL.md`（发布清单不进 npm 包）；`npm pack --dry-run` 36 个文件、677.7 kB。
- npm：已登录（`npm whoami` → `hidewellray`）；`dsh-my-prompt` 在 registry 仍 404（名称可用，2026-12-22 01:05 +08 检查）。
- GitHub：公开仓库，MIT，创建于 2026-12-21T15:55:28Z；topics 含 `dsh-plugin`；`main` 为默认分支；`assets/icon.png` 512×512 PNG，raw URL 200。
- awesome 条目草稿（`local/awesome-entry.yml`）用 `awesome-dsh-plugin` 的 `validateEntries` 本地校验：0 个问题（列表 2026-12-22 00:49 +08 的 main，68687cee，总 16809 条）；无同名/同功能条目（详见 `local/awesome-submission.md`）。
- SkillPie 提交入口已核实：Fork `skillpie/dsh-plugins` → 在 `dsh-plugins-plugin/plugins.json` 的 `entries` 加一条 → 提 PR（`dsh-featured` 的“申请收录”弹窗指引；仓库已有同类 PR #3）。条目已备在 `local/skillpie-entry.json`。

## 当前阻塞

### npm publish：等待用户一次性验证（EOTP）

- `npm publish --access public` 已尝试两次，npm 返回 `EOTP`：需要浏览器一次性验证。**包还没有发布到 npm（registry 仍 404）**。
- 需要用户在仓库根目录自行执行（不要在对话里贴 token / OTP）：

  ```sh
  npm publish --access public
  ```

  按提示在浏览器完成验证；如果开了 2FA 也可以用 `npm publish --access public --otp=<验证码>`。完成后告诉维护会话。
- 发布成功后维护会话接着做：
  1. 验证 `registry.npmjs.org/dsh-my-prompt` 的 `dist-tags.latest` 是 `0.1.0` 且 `dist.tarball` 可下载（新包名首发热可能出现短暂 `0.0.0-stage` 或 tarball 404）。
  2. 干净 profile 实测 `dsh plugin --profile <clean> add dsh-my-prompt@0.1.0`（pnpm 忽略发布未满 24 小时的版本，要写版本号；镜像可能滞后），并验证插件启用。
  3. 把两份 README 的“npm 发布待验证 / pending verification”改成已发布；更新本清单。
  4. 到 23:55 后按 `local/awesome-submission.md` 提 awesome PR；再走 SkillPie PR。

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

- 重复检查：没有完全相同条目。最近的重叠与差异见 `local/awesome-submission.md`。

### SkillPie 精选

- 索引：`https://skillpie.cn/api/plugins/index.json`（当前 profile 的 plugin-market 索引）；条目来自 npm。
- 提交：Fork `skillpie/dsh-plugins` → 修改 `dsh-plugins-plugin/plugins.json` 的 `entries` → PR；需要 GitHub 登录/授权，当前维护会话只被授权 push 本仓库。
- 准备条目：`local/skillpie-entry.json`（`package: dsh-my-prompt`、`title: 我的提示词`、`description`、`tags`、`homepage`、`author`、`category: session`、`descriptionEn`）。
- 前提：npm 先发布成功（SkillPie 的安装按钮按 npm latest 拼 `包名@版本`）。

## 发布后 / 合并后

- 更新两份 README 状态与安装方式；`ROADMAP.md` 社区投稿前检查勾选干净 profile 安装项。
- 合并后更新 `README` 的“尚未提交到 awesome-dsh-plugin / not listed yet”文案。
- 若 awesome PR 被 `held: author`，只推修复并在同一 PR 留一条说明。

## 不要做

- 不要提前提 awesome PR（仓库年龄不够）。
- 不要用真实提示词/用户名/余额/私有仓库做截图或示例。
- 不要在用户未完成 npm 验证时声称已发布；不要自行登录/修改用户 npm 账户设置。
