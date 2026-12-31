# 发布运行手册（每次发版固定流程）

目标：**npm 发布是本仓库唯一可主动发起的动作；市场目录是异步下游。** 只有
`npm run release:status -- --strict` 返回 0，才能对外说“市场已更新”。npm 发布
成功但目录仍显示旧版本时，必须如实写“已发布 npm，市场目录待上游刷新”。

历史发布记录、tarball、CI 链接见 [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md)。

## 1. 渠道清单：谁更新、何时算更新完

| 渠道 / 源 | 地址 | 由谁更新 | 我们每次发版要做什么 | 是否阻塞 npm 发布 | 完成标准 |
| --- | --- | --- | --- | --- | --- |
| npm 包（版本真源） | `registry.npmjs.org/dsh-my-prompt` | 本仓库推送版本号到 `main`，`.github/workflows/release.yml` 用 OIDC trusted publishing 自动发布 | 升 `package.json`/`package-lock.json`、改 CHANGELOG/README/DETAIL/本清单、build/check/test、commit/push | 是 | CI `Release` success、`Publish to npm` success、`npm latest == package.json`、tarball 解包 check/test 通过 |
| npm 国内镜像 | `registry.npmmirror.com/dsh-my-prompt` | 镜像自动同步 | 无需提交；用状态脚本核对 | 否（可能短暂滞后） | `latest == version`；滞后时等同步 |
| awesome-dsh-plugin 收录条目 | `github.com/awesome-dsh-plugin/awesome-dsh-plugin` → `data/plugins/RayW999__dsh-my-prompt.yml`；页面 `awesome-dsh-plugin.com/p/RayW999/dsh-my-prompt/` | 上游维护；本插件条目已通过 PR #25613 合并 | **无需每次提 PR**；条目无版本字段，不要手改加版本号；只有描述/分类/图标/截图等需要修改时才向上游提 PR（先和用户确认）；核对 raw 条目 HTTP 200 | npm 发布不依赖它；已收录 | raw YAML 存在且指向 `https://github.com/RayW999/dsh-my-prompt` |
| DSH 内置市场 · 实时目录 | `https://awesome-dsh-plugin.com/plugins.json` | 上游 `build-site` workflow：每天 `02:23 UTC`（北京时间约 10:23）定时探测 npm 并重建；**普通 push 构建不重新探测 npm** | 无需提交；发版后用状态脚本核对 `dsh-my-prompt.version`；显示旧版本时按下文“市场待刷新”处理 | 否（异步下游） | 目录中 `plugins[name=dsh-my-prompt].version == version`（`--strict` 必须 OK） |
| DSH 内置市场 · npm 目录包 | `registry.npmjs.org/dsh-plugin-catalog`（DSH 也可能走腾讯/ npmmirror 镜像） | 与上一行同一次上游构建发布；目录包内含 `plugins.json` | 无需提交；状态脚本会下载包并核对其中条目版本 | 否（异步下游） | `dsh-plugin-catalog` 内的 `dsh-my-prompt.version == version` |
| 本机 DSH 市场缓存 | `%USERPROFILE%\.dsh\dsh-market\catalog-served\v1\*.json`（macOS/Linux 为 `~/.dsh/...`） | DSH 客户端联网后自取 | 上游目录正确后刷新市场/重开窗口；**绝不手改缓存伪造版本** | 否 | 本地缓存条目版本等于目标版本；仅信息性检查，不参与 `--strict` |
| SkillPie 市场 | `skillpie.cn/api/plugins/index.json` | 维护者审核 `skillpie/dsh-plugins` PR | **当前非活跃渠道**：PR #8 已于 2026-12-24 被关闭未合并，索引无本插件；不要更新旧 PR 的分支当作发版。若用户决定重新投稿，另开新 PR 并按对方审查流程走 | 否（未收录） | 若从未收录变为已收录，则条目版本需等于目标版本；否则 `N/A` |
| GitHub 仓库主页（About + README + screenshots） | `github.com/RayW999/dsh-my-prompt` | 本仓库 | 每次发版同步 `package.json`/`locale` 功能描述、两份 README 的功能叙述/使用速览/留意/路线状态；截图或功能变化时更新 `screenshots.json`（上游上限 8 张）与截图；用 GitHub API/UI 更新仓库 About description/topics | 否，但属于“完整发布”的必做项 | raw `README.md` / `README.zh-CN.md` 含目标版本、新功能叙述和 pin；仓库 About 含当前功能关键词（`githubRepository` / `githubReadmes` OK） |
| GitHub Release / tag | `github.com/RayW999/dsh-my-prompt/releases` | 本仓库发布者（`gh` 或 owner token 调 API） | npm 发布成功后创建 `v<version>` Release，指向版本提交，release notes 从 CHANGELOG 该版本整理并写显式安装命令；标记 latest | 否，但属于“完整发布”的必做项 | `releases/latest` 的 tag 是 `v<version>`（`githubRelease` OK） |

要点：

- **npm 是版本真源**。awesome 条目本身不带版本；DSH 市场上显示的版本来自
  awesome-dsh-plugin 上游的 npm 探测缓存（`data/npm-map.json` 在 Actions 缓存中，
  不在可提交的仓库文件里）。所以“改 YAML 加 version”或“空 push 本仓库”都没用。
- 上游定时构建可能延迟、持续数小时（2026-12-27 的 run 从 10:29 到 15:27 北京时间），
  且探测 npm 发生在构建开头。**如果发版晚于当天探测开始，市场版本只能等下一次
  每日构建**（通常次日）才更新。想当天就进市场，尽量在 `02:23 UTC / 北京 10:23`
  之前完成 npm 发布；否则直接预期次日更新，不要反复重试。
- `workflow_dispatch` 的单条目刷新（输入 `target_repo=RayW999/dsh-my-prompt`）需要
  awesome-dsh-plugin 仓库管理员权限；普通贡献者调用会得到 403
  `Must have admin rights to Repository`。资助方式只有：等下一次定时构建，或请
  维护者执行 targeted refresh。可以在确认确有必要时按上游 `list-problem` 模板开
  issue 请求（2026-12-27 的例子是 [#27083](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/issues/27083)），
  但不要每小时重复开。
- pnpm 有 24 小时最小发布年龄：刚发布的版本用不带版本号的
  `dsh plugin add dsh-my-prompt` 可能仍解析到旧版；要立刻安装必须显式写
  `dsh-my-prompt@<version>`（README 安装段已有说明）。
- 截图更新同样由上游夜间构建抓取本仓库 `HEAD` 的 `assets/screenshots` 与
  `screenshots.json`（最多 8 张）；不需要为版本更新提截图 PR。但每次功能变化要在
  本仓库内先更新 README 截图叙述与 `screenshots.json`，否则市场页仍显示旧功能图。
- GitHub 仓库是“版本与功能叙述”的公开入口：README 正文、仓库 About、GitHub
  Release notes、`package.json`/`locale` 描述都要写当前版本的新能力；只改版本号
  不改功能叙述，或只写 npm release 不建 GitHub Release，都算漏更新。

## 2. 每次发版固定步骤

### A. 发布前

1. 确认工作树干净且用户在白天明确要求发布（夜间自动任务永远不发布）。
2. 更新版本与说明，**只改任务文件**：
   - `package.json` 与 `package-lock.json` 的 `version`（同步）；
   - `CHANGELOG.md`：把 `[Unreleased]` 改成 `## [<version>] - YYYY-MM-DD`；
   - `README.md`、`README.zh-CN.md`：除了状态行 published/latest 版本与显式安装 pin，
     还要更新 **What it does / 功能介绍、Using it / 使用速览、Good to know / 留意、
     Status and roadmap / 状态和后续计划** 中的新功能叙述；功能变化时加入新截图、更新
     `screenshots.json`（≤8 张）；
   - `package.json` 的 `description`/`keywords` 与 `locale/en.json`、`locale/zh.json`
     的功能描述；
   - `docs/DETAIL.md` 的“当前”版本、`ROADMAP.md` 对应进度；
   - `docs/RELEASE_CHECKLIST.md`：新增该版本一节（范围、验证、发布后补登发布结果）；
   - `AGENTS.md` / `docs/NIGHTLY_WORKFLOW.md` 中“当前已发布版本”的夜间禁发基准改成新版本。
3. 跑门禁：`npm run build`、`npm run check`、`npm run check:packs`、
   `node --test --test-isolation=none tests/*.test.mjs`
   （Windows 沙箱用 in-process 等价命令；CI 的 `Pack dedupe audit` 跑精确/近似去重审计，
   `Test` 跑正式 `npm test`）。
   若含 UI 改动，另跑 `local/screenshot-harness` 相关烟测。
4. 确认 diff 只包含版本/文档与本轮代码，没有 `local/`、凭证、真实提示词。

### B. 发起发布（npm）

1. 提交并推送 version bump，例如
   `release: 0.5.0 query syntax, search scopes and merged duplicates`。
2. 打开该提交触发的 GitHub `Release` run：
   - 必须 `success`，且 `Publish to npm (trusted publishing)` 为 `success`
     （若该版本已存在则应为 `skipped`，说明不用重复发）；
   - 若在 `main` 上修复后重推，继续观察新的 run；若无法解决，回滚自己的发布提交并在
     `RELEASE_CHECKLIST` 如实记录，不能绕过检查。
3. 核对 npm 元数据与 tarball：
   - `npm run release:status -- --npm-only` 应为 0；
   - `npm view dsh-my-prompt version dist-tags` 中 `latest` 等于目标版本；
   - 下载 `npm pack dsh-my-prompt@<version>`，解包后 `node scripts/check.mjs` 与
     `node --test --test-isolation=none tests/*.test.mjs` 通过（临时目录解包，勿把
     `node_modules` junction/临时文件留进仓库）。
4. 更新 GitHub 仓库页并创建 Release（npm 发布成功后做）：
   - 仓库 About description 与 topics 改成当前功能叙述（本地脚本只检查关键词，
     功能语义由人确认）；
   - 创建 GitHub Release/tag `v<version>`，target 用本次版本提交（不是较早提交），
     release notes 写本版本功能要点、安装命令与 CHANGELOG 链接，标记 latest；
   - `npm run release:status` 的 `githubRepository`、`githubReadmes`、`githubRelease`
     必须为 `[OK]`；`--strict` 也把它们计入。

### C. 发布后立即检查下游（不能跳过）

1. 跑 `npm run release:status`（默认人读输出）。
   - 该脚本检查：npm registry、npmmirror、awesome 条目、实时 `plugins.json`、
     npm `dsh-plugin-catalog` 包内条目、本机 DSH 缓存、GitHub 仓库描述、GitHub main
     上两份 README 的版本/功能叙述、GitHub latest Release、SkillPie。
   - 首次全量检查会下载约 25 MB 实时目录 + 约 8.5 MB 目录 npm 包，网络慢时可能
     要几分钟；`--npm-only` 是快速发布门禁，`--strict` 才是完整渠道门禁。
   - 退出码：默认 npm 不等于期望版本时 1，否则 0（下游显示 `[WAIT]` 不代表 npm
     失败）；`--strict` 在任一活跃下游未匹配时 1；`--json` 输出机器可读 JSON；
     `--version <x.y.z>` 可指定期望版本。
2. 按输出记录真实状态：
   - **npm OK + awesomeCatalog OK + npmCatalog OK + GitHub 三项 OK**：下游与
     GitHub 页已更新，可以在 `RELEASE_CHECKLIST` 写“DSH 市场目录显示 `<version>`”
     并记录 GitHub Release 链接。
   - **npm OK + 下游 `[WAIT]`**：写明“npm 已发布 `<version>`；awesome/DSH 实时目录
     与 `dsh-plugin-catalog` 仍为 `<old>`，原因是上游探测缓存尚未刷新”，附检查时间。
     同时检查上游 `build-site` 最近的定时 run：如果其开始时间早于本次 npm 发布时间，
     这是正常延迟，等下一次每日探测；如果已过下一次每日构建仍是旧版，或上游 run
     失败，再开 issue（附 npm 发布时间、npm latest、实时目录条目版本、上游 run 链接），
     不要用本地缓存绕过。
   - **npm 不 OK**：先解决发布，不要发布“市场已更新”之类的结论。
3. 本地 DSH 端：上游目录更新后，让用户刷新/重开插件市场（DSH 会缓存目录）；上游
   未更新前，本地重试也不会看到新版本。要让用户立刻用上新功能，给出显式安装命令
   `dsh plugin --profile desktop add dsh-my-prompt@<version>`。
4. 若 SkillPie 未来恢复收录，再在 `--strict` 中把它作为活跃渠道核对；当前它不在
   `skillpie.cn/api/plugins/index.json`，输出 `[N/A]` 是正常。

### D. 记录并收尾

1. 更新 `docs/RELEASE_CHECKLIST.md` 该版本小节：CI run 链接与时间、tarball/shasum/
   文件数、解包验证、**各渠道实际状态**（npm/awesome/DSH 目录/npm catalog/GitHub
   Release 与 README/About 功能叙述/SkillPie）；
   若市场待刷新，写明原因、检查日期、预期上游刷新时点/issue。
2. 提交文档（例如 `docs: record <version> npm release and market status`）并推送；
   这次 `Release` run 通常 `success` 且 `Publish to npm` 为 `skipped`；确认 npm
   `latest` 没有变化。
3. 等下一次上游每日探测后再跑 `npm run release:status -- --strict`；只有在它返回
   0 后，才把发布记录里的市场状态从“待刷新”改成“已显示 `<version>`”。如果连续
   两个每日构建仍不更新，带上时间线向上游开 issue / 请维护者处理。
4. 对外（用户）回复必须模板化区分：
   - 全渠道就绪：“已发布 npm `<version>`；GitHub Release `v<version>` 与功能叙述已更新；
     DSH 市场目录已显示 `<version>`。”
   - 上游待刷新：“npm 已发布 `<version>`（`latest=<version>`）；DSH 市场目录目前
     仍是 `<old>`，因为它读取 awesome-dsh-plugin 的每日 npm 探测缓存，下一次探测
     后才会显示新版本；GitHub Release `v<version>` 与 README/About 功能叙述已更新。
     现在安装请用 `dsh-my-prompt@<version>`。”
   - 不要只凭 npm publish success 或 CI 的 `Verify market directory presence` 就
     说市场版本已更新（后者只验证条目存在，不校验目录版本是否最新）。

## 3. 快速命令

```sh
# 本地门禁
npm run build
npm run check
node --test --test-isolation=none tests/*.test.mjs

# 发布后：只看 npm（退出码 0 才算 npm 发布到位）
npm run release:status -- --npm-only

# 发布后：全渠道报告（默认退出码只由 npm 决定；下游 [WAIT] 不等于 npm 失败）
npm run release:status

# 全渠道门禁：所有活跃下游都等于期望版本才退出 0
npm run release:status -- --strict

# 机器可读
npm run release:status -- --json

# GitHub Release（npm 发布成功后；token 不写进仓库，也不打印）
gh release create "v$VERSION" --target "$RELEASE_COMMIT" \
  --title "v$VERSION — <本版本主题>" --notes-file release-notes.md --latest
```

## 4. 不要做（都是从这次 0.5.0 卡点总结）

- 不要只看 npm publish success 就宣告市场更新；**必须**看 `release:status` 的
  `awesomeCatalog` 和 `npmCatalog` 两行是否 OK。
- 不要漏更新 GitHub：只改 README 的版本号/安装 pin，漏改 What it does / 功能介绍、
  Using it / 使用速览、留意、Status/路线图、`screenshots.json`、`package.json`/locale
  描述、About description 或 GitHub Release notes，都属于“功能叙述没更新”。
- 不要漏建 GitHub Release `v<version>`（指向本次版本提交、notes 写新功能与安装命令）；
  不要把它打成旧提交或只留下空标题。
- 不要手改 `dsh-plugin-catalog`、`awesome-dsh-plugin` 仓库里的版本字段或本机
  `~/.dsh/dsh-market` 缓存；版本来自上游探测，改缓存会误导且不能长期生效。
- 不要在发布后马上对 awesome-dsh-plugin 反复 `workflow_dispatch` 或开重复 issue；
  非管理员必得 403，正常延迟等下一次每日探测即可。
- 不要把 SkillPie 当成当前活跃渠道去更新已关闭的 PR #8；它不在当前目录里。
- 不要在发布前忘记把 `AGENTS.md` / `docs/NIGHTLY_WORKFLOW.md` 的禁发基准版本改为
  新版本，否则后续夜间任务会拿旧版本当“当前版本”。
