# 发布与社区收录检查清单

最近更新：2027-01-02 23:03 +08:00。版本 `0.7.0`（npm `latest`；DSH 市场目录/npmCatalog 为 `0.6.1`，等下一次每日探测；介绍 PR #28737 已更新为 0.7.0 文案且检查通过、待合并），DSH `0.4.1-alpha.1`（项目历史基线 `0.3.0-rc.4`），Node 24 / npm 11。
功能边界见 [AGENTS.md](../AGENTS.md)，路线见 [ROADMAP.md](../ROADMAP.md)。
每次发版的渠道责任、时序与验收门禁见 [RELEASE_RUNBOOK.md](RELEASE_RUNBOOK.md)；发布后用 `npm run release:status` 核对，全渠道更新完成以 `npm run release:status -- --strict` 退出 0 为准。

## 0.7.0（2027-01-02，写作框架场景包与精确别名搜索）

- **范围**：按用户提供并明确要求接入的两份本地写作框架材料，新增第 13 个原创场景包 `writing-frameworks-zh`（22 条）；同时改进跨包搜索的精确术语/精确别名优先排序，确保 `写作框架`、`写作主编`、`SCQA`、`BLUF` 等查询先命中新包。不修改存储结构、不改 Host 文件 API、不改界面代码（`client.js` 未变），不改变会话日志只读与本地优先边界。
- **评估与取舍**：两份材料的价值在「20 套框架的系统覆盖 + 判据/模板/自检 + 按卡点选框架决策表 + 写作主编总控 + 来源诚实边界」。接入为：`wf-editor`（写作主编：先判卡点、最多选 1–2 个框架、保留原意/事实/口吻、不编造、报告 3 处改动与自检）、`wf-selector`（四类地图与卡点决策表）以及 20 套方法各 1 条；子分类 5 个：选择与总控 2、开头与标题 4（BLUF、关键词主题、4U、滑梯式写作）、结构骨架 6（金字塔原理、SCQA、AIDA、PAS、PASTOR、皮克斯故事法则）、句子手术 6（奥格威写作备忘录、奥威尔六条、海明威星报规范、津瑟去冗、像说话一样写作、为忙碌的读者写作）、载体与协作 4（Stripe 写作文化、亚马逊六页备忘录、Basecamp 写作规则、Google 技术写作）。不复制原图版式、人物照片、原整理者自拟示例改写或未授权素材；不引入需要跨会话持久记忆但插件无相应能力的设计；不把方法宣传为已证实因果效果。
- **内容与搜索**：每条提示词含输入占位符、步骤、输出格式、自检与“不得编造事实/数据/案例/优惠”约束；AIDA/PAS/PASTOR/4U 明确禁止虚构效果、客户评价、资质或虚假紧迫感。新包 37 个别名。`packSearch` 将精确别名与场景短名/分类同等视为 `meta`（+24）并用于 `scenes` 优先排序，仅靠包含关系命中的别名仍为 `alias`（+16）；`searchVersion` 仍为 2，接口形状不变。
- **精选库计数**：15 个包 / 2,532 条唯一正文（13 个原创场景包 350 条 + open-zh 2,171 条 + langgpt-zh 11 条）。`package.json`、`locale/en.json`、`locale/zh.json` 描述同步为 13 个场景 / 350 条；`package.json` keywords 增加 `writing-frameworks`。
- **文档与素材**：README（中英）、`docs/DETAIL.md`、`content/packs/README.md`、`ROADMAP.md`、`AGENTS.md`、`docs/NIGHTLY_WORKFLOW.md`、CHANGELOG（`[0.7.0] - 2027-01-02`）更新；`packs-overview.png` 等截图重拍为 15 个提示词包；`tests/packs.test.mjs` 增加新包 22 条/5 子分类/22 组框架查询断言，`tests/host.integration.test.mjs` 更新 15 包与 `/packs/writing-frameworks-zh`、HTTP 搜索断言。
- **自动门禁（本地，2027-01-02 22:36 +08:00）**：`npm run build`（client.js 447,454 bytes，无变化）、`npm run check`（26 files / 474 locale keys / 444 referenced strings）、`npm run check:packs`（15 packs / 2,532 items / 0 exact / 0 near-duplicate）、`node --test --test-isolation=none tests/*.test.mjs`（79/79）；13 个浏览器烟测全部通过（已适配 15 个包 / 13 个场景卡片的计数；含提示词浮层固定尺寸与主题检查）。旧 0.6.1 与 0.6.0 的 npm/GitHub 记录保留在下方历史小节。
- **npm 自动发布（异步处理事件）**：提交 `085e77b release: 0.7.0 writing frameworks pack and exact-alias search` 推送到 `main` 后，[Release run #32](https://github.com/RayW999/dsh-my-prompt/actions/runs/53311667630) 中构建、`check`、`audit`、`test`、`Check whether this version already exists` 全部 success，`Publish to npm (trusted publishing)` 步骤 success（npm 于 14:37:38Z 接受并返回 `+ dsh-my-prompt@0.7.0`、`Your package is being processed and may take a few minutes to become available`），但随后 40×10 秒的等待步骤在 14:44:28Z 超时导致 **该 run 最终标记 failure**，`Verify market directory presence` 被跳过。实际 npm 在 **2027-01-02T14:47:57.415Z**（约 10 分钟后）才暴露版本元数据，tarball URL 到约 **14:53Z**（约 15.5 分钟后）才返回 200；随后手工核对 `npm registry latest=0.7.0`、`npm run release:status -- --npm-only` 通过。发布没有失败，只是 npm 侧异步处理晚于原等待窗口；**修复**：将 `.github/workflows/release.yml` 等待步骤延长到 180×10 秒（30 分钟），并要求版本记录与 dist tarball URL 均可用才通过。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.7.0.tgz`（88 files；pack 8,117,063 bytes；unpacked 13,204,406 bytes；shasum `71be8cb4b1b7a8754a46548ec615f54530f4361a`；integrity `sha512-fCvFkLNxkv4o3Oq+ObArxW66wp+w5oa7zCCukyTRHDl8PCC65cOt5ZQLnDCLOW1OY35kpG6BwcYkA5P9KRbkPw==`）。
  - 下载解包验证：包内 `package.json` 为 `0.7.0`、description 为 13 场景 / 350 条（单行、与 `locale/en.json` 一致）且 keywords 含 `writing-frameworks`；中文 locale 描述为 13 场景 / 350 条、单行、句号结尾；`content/packs/writing-frameworks-zh.json` 含 22 条、order 13、37 个别名；`node scripts/check.mjs` 通过（26 files / 474 locale keys / 444 referenced strings / client 447,454 bytes）；`node scripts/audit-packs.mjs` 通过（15 packs / 2,532 items / 0 exact duplicates / 0 near-duplicates）；`node --test --test-isolation=none tests/*.test.mjs` **79/79 通过**。
- **GitHub 版本与功能叙述**：创建 [GitHub Release v0.7.0](https://github.com/RayW999/dsh-my-prompt/releases/tag/v0.7.0)（2027-01-02T14:49:35Z 发布并成为最新版；tag `v0.7.0` 指向发布提交 `085e77b9e24edc2b1628a93fd1becb94dc46c880`，notes 写写作框架包 22 条、精确别名搜索、15 包/2532 条、发布工作流加固、安装与验证说明）。仓库 About 更新为 294 字符的新叙述（含 DeepSeek Harness、search、duplicates、saved、13 scenario packs、20 classic writing frameworks、optimize、AGENTS confirmed edits、redesigned light/dark UI），topics 新增 `writing-frameworks`。GitHub main 两份 README 状态/安装 pin 已切到 `0.7.0` 并加入 0.7.0 状态条目；`release:status` 的 `githubRepository` / `githubReadmes` / `githubRelease` 在 2027-01-02T14:54:59Z 均为 OK。
- **市场（发布后核对 2027-01-02T14:54:59Z，检查耗时约 365 秒含目录超时）**：`npm run release:status` 退出 0（npm 发布门禁），`npmRegistry` 0.7.0 OK、`awesomeListing` 已收录 OK，GitHub 三项 OK。
  - `npmMirror` 仍为 `0.6.1`（镜像同步滞后，属正常）；`npmCatalog` `dsh-plugin-catalog@2027.102.45115` 携带 `0.6.1`；本机市场缓存 `0.6.1`（fetched 2027-01-02T10:48:20.297Z，仅供参考，不手改）；实时目录 `awesomeCatalog` 本次检查下载超时（`The operation was aborted due to timeout`），但其可见的 npmCatalog 与本机缓存显示 **0.6.0、0.6.1 已进入市场目录**；0.7.0 于 14:37Z 发布，晚于 2027-01-02 当日每日探测（约 02:23 UTC / 北京 10:23），因此 **0.7.0 当前不在市场目录**，需等下一次每日探测（预计 2027-01-03 02:23 UTC / 北京时间约 10:23 起，实际以上游构建为准）。`--strict` 尚未通过，不手改目录/缓存，不重复开 issue 或要求 dispatch。
  - 市场介绍 PR：[awesome-dsh-plugin PR #28737](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/28737) 已从 0.6.1 分支更新到 0.7.0 的 7 点分节排版文案（13 场景 / 350 条，含 20 套写作框架与改稿主编；branch `RayW999:update-dsh-my-prompt-description-060`，只改 `data/plugins/RayW999__dsh-my-prompt.yml`，+2/-2）；PR 标题 `Update RayW999/dsh-my-prompt description (0.7.0, labelled sections)`，`mergeable_state=clean`，`Submission gate` 与 `check` 均 success，当前 open，待维护者审核合并。合并前市场仍显示旧介绍。
  - SkillPie：`skillpie.cn/api/plugins/index.json` 仍不含本插件（PR #8 已关闭未合并），属 inactive channel，N/A。

## 0.6.1（2027-01-01，提示词浮层固定尺寸与市场介绍排版）

- **范围**：按用户反馈修复输入框“提示词”浮层在“精选提示词 / 我的收藏”两个分支间因结果数量不同而自动伸缩的问题；同时按用户要求重排市场/npm 介绍文案。不改 Host API、不改存储结构、不改已有功能语义。
- **固定尺寸浮层**：`src/client/PromptPicker.jsx` 的定位逻辑改为同时设置 `height`（`max(220, min(640, rect.top - 24, innerHeight - 32))`），不再使用随内容变化的 `maxHeight`；`.mp-pick-popover` 固定 `width: min(680px, calc(100vw - 24px))`（窄屏 `calc(100vw - 16px)`）且 `overflow: hidden`，新增 `.mp-pick-scroll` 作为唯一内部滚动区。头部、分支标签、搜索区（及收藏分支的筛选/计数、底部操作）固定；精选分支的搜索/筛选/计数等随内容在内部滚动。切换分支、搜索/筛选条件时滚动区回顶部；内部滚动事件不会再触发重新定位（`place()` 忽略来自浮层内部的 scroll，并在几何未变时避免 setState）。`scrollbar-gutter: stable` 避免滚动条出现/消失导致宽度跳动。更新 `prompt-picker.png` 截图与 `docs/DETAIL.md`。
- **介绍文案排版**：核对 awesome-dsh-plugin 规则：`contributing.md` 与 `scripts/lib/entries.mjs` 明确要求 `description.en` / `description.zh` 必须是单行、以句号结尾，换行会校验失败；DSH 市场（`dsh-client-ui-plugin-market`）把介绍渲染为普通 `<p>`（`white-space: normal`），即使写入换行也会被折叠。因此在单行约束内改写为带视觉分节的短句布局：中文 `【归档】… · 【收藏】… · 【精选】… · 【提示词】… · 【优化】… · 【系统提示词】… · 【界面】…`，英文 `[Archive] … · [Saved] … · [Curated] … · [Prompts] … · [Optimize] … · [System] … · [UI] …`，保留所有功能声明与数字（12 场景 / 328 原创 / 2,171 开源 / 11 LangGPT），末尾保留句号。更新 `package.json`（`description`）、`locale/en.json`、`locale/zh.json` 与上游 awesome 条目的 YAML 描述。
- **自动门禁（本地，2027-01-01 10:24 +08:00）**：`npm run build`（client.js 447,454 bytes）、`npm run check`（26 files / 474 locale keys / 444 referenced strings）、`npm run check:packs`（14 packs / 2,510 items / 0 exact / 0 near-duplicate）、`node --test --test-isolation=none tests/*.test.mjs`（78/78）；13 个浏览器烟测通过，其中 `smoke-picker` 新增固定尺寸断言：1440px 下精选/收藏切换及打开场景时浮层 `left/right/top/bottom/width/height` 完全一致、内部滚动时外框不动、480px 窄屏下分支切换同样保持外框尺寸。描述格式校验：中英文均为单行、以句号结尾、各含 7 个分节标题（`【归档】…【界面】` / `[Archive]…[UI]`），`package.json` 与 `locale/en.json` 完全一致。
- **npm 自动发布**：提交 `e7b9314 release: 0.6.1 fixed prompt picker and scannable descriptions` 推送到 `main` 后，[Release run #29](https://github.com/RayW999/dsh-my-prompt/actions/runs/53075574446) 通过 OIDC trusted publishing 自动发布并 success（`Publish to npm` / `Wait for published version` / `Verify market directory presence` 全部 success）；`latest=0.6.1` 于 **2027-01-01T02:29:27.698Z**（北京时间 2027-01-01 10:29:27）生效，带 SLSA provenance attestation；`npm run release:status -- --npm-only` 通过。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.6.1.tgz`（87 files；pack 8,093,347 bytes；unpacked 13,143,538 bytes；shasum `fae263094a08cc87962bfa9c9f4bd7c70c9a15c1`；integrity `sha512-AcpNTPqD0fdcZmmJ1AJzdLbB4ICgluY6fKqsl/ric1lCVQrse5avPj1QFOe5P45iQtj7SUc94KBCnvK3vEmAMQ==`）。
  - 下载解包验证：包内 `package.json` 为 `0.6.1`、英文描述 7 个 `[Section]` 标记且与 `locale/en.json` 一致；中文 locale 描述单行、句号结尾、含 7 个 `【…】` 分节；`node scripts/check.mjs` 通过（26 files / 474 locale keys / 444 referenced strings / client 447,454 bytes）；`node scripts/audit-packs.mjs` 通过（14 packs / 2,510 items / 0 exact duplicates / 0 near-duplicates）；`node --test --test-isolation=none tests/*.test.mjs` **78/78 通过**。
- **GitHub 版本与功能叙述**：创建 [GitHub Release v0.6.1](https://github.com/RayW999/dsh-my-prompt/releases/tag/v0.6.1)（2027-01-01T02:30:51Z 发布并成为最新版；tag `v0.6.1` 指向发布提交 `e7b93142fc14971ad3870fd7365b2611f8522950`，notes 写固定尺寸浮层、市场介绍排版、安装命令与验证说明）。GitHub main 上两份 README 状态/pin 已切到 `0.6.1` 并新增 0.6.1 状态条目；仓库 About 仍准确覆盖当前功能叙述（本次无需改动），topics 保持包含 `system-prompts`、`agents-md`、`ui-design`。`release:status` 的 `githubRepository` / `githubReadmes` / `githubRelease` 均为 OK。
- **市场（发布后核对 2027-01-01T02:31:01Z）**：`npm run release:status` 退出 0（npm 发布门禁），`npmRegistry` 0.6.1 OK、`npmMirror` 0.6.1 OK、`awesomeListing` 已收录 OK；GitHub 三项 OK。
  - 实时目录 `awesomeCatalog` 仍为 `0.5.0`（catalog updated 2026-12-31）；`npmCatalog` `dsh-plugin-catalog@2026.1231.44690` 仍携带 `0.5.0`；本机市场缓存为 `0.5.0`（fetched 2026-12-31T23:52:13.907Z，仅供参考，不手改）。0.6.0（01:55:44Z）与 0.6.1（02:29:27Z）均尚未出现在目录；每日探测约 02:23 UTC 启动但构建可能需数小时，或本次探测未覆盖 0.6.1，需等上游构建/下一次每日探测后再核对（如连续两个每日构建仍未收录再按 runbook 处理）。**当前不可宣称 DSH 内置市场已更新到 0.6.1**，`--strict` 尚未通过。
  - 市场介绍文案排版：核对 awesome-dsh-plugin `contributing.md` 与 `scripts/lib/entries.mjs`——描述必须单行（含换行会校验失败）且 DSH 市场把介绍渲染为普通段落，因此用 `【分节标题】`/`[Section]` + `·` 重排短句。已把 [awesome-dsh-plugin PR #28737](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/28737) 的分支 `RayW999:update-dsh-my-prompt-description-060` 更新为新排版（PR 标题改为 `Update RayW999/dsh-my-prompt description (0.6.1, labelled sections)`；只改 `data/plugins/RayW999__dsh-my-prompt.yml`，+2/-2；YAML 中英文均含 7 个分节且中文以 `。` 结尾）；当前 open，PR check 正在运行（`mergeable_state=unstable`），待维护者审核合并后市场介绍才会换成排版后的版本。
  - SkillPie：`skillpie.cn/api/plugins/index.json` 仍不含本插件（PR #8 已关闭未合并），属 inactive channel，N/A。

## 0.6.0（2027-01-01，系统级提示词管理与全插件界面重构）

- **范围**：按用户明确要求新增第四个一级标签「系统提示词」，并在页面解释 DSH 指令加载机制后允许编辑、新建、删除用户全局与项目级 AGENTS 指令文件；同时整体重构所有插件页面的导航、层级、按钮、排版、弹窗与浅色/深色主题。修复发布前在真实 DSH 深色主题中反馈的“按钮一片白色、没有内容”问题。不改会话日志只读边界，不修改核心系统提示词，不新增外部网络请求；`0.6.0` 为 `package.json` 版本（`0.5.2` 保持已发布历史）。
- **系统提示词管理**：核对本机 DSH `0.4.1-alpha.1` 的 `@deepseek-ai/dsh-system-prompt` / `@deepseek-ai/dsh-agent-instructions`。核心层由 `dsh-system-prompt` 与已挂载包/插件/配置按段装配，页面只读说明；用户全局只检查 `$DSH_HOME/AGENTS.md` → `$DSH_AGENTS_HOME/AGENTS.md`（默认 `~/.dsh`、`~/.agents`，仅 `AGENTS.md`）；项目层从 `.git` 最近祖先根（找不到回退 cwd）到会话 cwd 逐级检查 `AGENTS.md` → `CLAUDE.md` → `AGENTS.local.md` → `CLAUDE.local.md`。新增 `src/host/instructions.js` 与 `src/client/SystemPrompts.jsx`；页面展示三层卡片、四条机制说明、项目/工作目录选择、指令文件链、加载顺序、trim 内容去重（空文件也参与，不同目录组不折叠）、默认每链 65,536 bytes / 单文件 1 MiB 预算估算、只读/缺失/重复状态与预算条。
- **写入安全与强制确认**：新增 owner-only 同源 API `GET /instructions?project=&cwd=`、`PUT /instructions/file`、`DELETE /instructions/file`。写入目标必须由当前归档会话 cwd 重新发现并验证项目根、cwd、目录链与白名单文件名；保存/删除要求匹配当前 SHA-256 `baseHash`（新建为 `null` 且内容非空），冲突返回 409 不覆盖；拒绝符号链接写入/删除（页面只读预览）与非普通文件；单文件上限 1 MiB。界面在保存/创建/删除前显示作用范围与后果，**必须勾选确认框**才可提交；删除用危险样式；未保存切换文件/项目/cwd/刷新会询问是否放弃；冲突提示提供“重新加载文件”（重载同一文件）。
- **界面与主题重构**：左侧固定导航栏（品牌、四个带图标/说明/数量徽标的入口、本地优先提示）+ 内容舞台；统一标题层级、按钮体系、KPI 卡、磨砂搜索筛选栏、卡片、空状态、弹窗/toast、系统页编辑器与输入框浮层；窄屏 ≤980px / ≤620px 折叠为紧凑导航（2×2 网格）与单列。**主题修复**：真实 DSH 的 `--dsw-alias-brand-primary` 是黑白反差墨色（浅色近黑、深色近白），不是强调色；改用 `--dsw-alias-state-business-primary` 作为强调色、`--dsw-alias-label-primary-foreground` 作为主题前景色，危险按钮深红底白字，复制成功绿底深字。本地 harness 的主题 token 改为镜像真实 DSH `dsh-client-ui-theme` 浅/深色值，并新增 `smoke-theme` 计算样式可读性检查。
- **市场介绍**：`package.json`（含 `keywords` 新增 `system-prompts`、`agents-instructions`、`ui-theme`）、`locale/en.json`、`locale/zh.json` 的描述更新为 7 点编号式简介（原 6 点 + 系统提示词管理 + 界面改版；本地优先保留在第 7 点）。`awesome-dsh-plugin` 上游条目的 `description.zh` / `description.en` 同步提交 PR 更新（沿用/新建 fork 分支，只改 `data/plugins/RayW999__dsh-my-prompt.yml`）。
- **文档与素材**：两份 README 更新为 `0.6.0` 状态/安装 pin，补充系统提示词使用速览、留意事项与 0.6.0 状态条目；`docs/DETAIL.md` 增加「系统级提示词管理」机制、安全边界、API 与限制；`ROADMAP.md` 记录 0.6.0 交付与主题修复；`AGENTS.md` 与 `docs/NIGHTLY_WORKFLOW.md` 更新当前版本与产品契约；CHANGELOG 将 Unreleased 归档为 `[0.6.0] - 2027-01-01`。截图已用真实主题 token 重拍并新增 `system-prompts.png`、`system-prompts-dark.png`、`system-confirm.png`；`screenshots.json` 更新为 8 张（含浅/深色系统页与确认框）。
- **自动门禁（本地，2027-01-01 09:52 +08:00）**：`npm run build`（client.js 446,302 bytes）、`npm run check`（26 files / 474 locale keys / 444 referenced strings）、`npm run check:packs`（14 packs / 2,510 items / 0 exact / 0 near-duplicate）、`node --test --test-isolation=none tests/*.test.mjs`（78/78）。此前 13 个浏览器烟测全部通过（含系统页 E2E、主题计算样式、原有功能回归；`local/` 不提交）。
- **npm 自动发布**：提交 `086e175 release: 0.6.0 system instruction manager and ui redesign` 推送到 `main` 后，[Release run #25](https://github.com/RayW999/dsh-my-prompt/actions/runs/53071830110) 通过 OIDC trusted publishing 自动发布并 success（`Publish to npm` / `Wait for published version` / `Verify market directory presence` 全部 success）；`latest=0.6.0` 于 **2027-01-01T01:55:44.102Z**（北京时间 2027-01-01 09:55:44）生效，带 SLSA provenance attestation；`npm run release:status -- --npm-only` 通过。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.6.0.tgz`（87 files；pack 8,092,094 bytes；unpacked 13,137,954 bytes；shasum `e7dcfb6051504db9e23245bea3ee880a1c79ef2d`；integrity `sha512-W7N4YhxfpP3ZJeL3ispI2uucOq6YTRKUHzE+06INNAPZRBAMk1jLHfo4n2u4lSvAO01hEFxFi2AgfTVKCQlJTA==`）。
  - 下载解包验证：包内 `package.json` 为 `0.6.0`、keywords 含 `system-prompts`，中文 locale 描述包含系统提示词（第 6 点）与界面改版（第 7 点），英文 locale 与 `package.json` 一致；`node scripts/check.mjs` 通过（26 files / 474 locale keys / 444 referenced strings / client 446,302 bytes）；`node scripts/audit-packs.mjs` 通过（14 packs / 2,510 items / 0 exact duplicates / 0 near-duplicates）；`node --test --test-isolation=none tests/*.test.mjs` **78/78 通过**。
- **GitHub 版本与功能叙述**：创建 [GitHub Release v0.6.0](https://github.com/RayW999/dsh-my-prompt/releases/tag/v0.6.0)（2027-01-01T01:57:17Z 发布并成为最新版；tag `v0.6.0` 指向发布提交 `086e175ec0ede226463d50f3e72062b1e10577ae`，notes 写系统提示词管理、安全写入与确认、界面重构、深色主题修复、安装与验证说明）。GitHub main 上两份 README 已切到 `0.6.0` 并补充系统提示词使用速览/留意/状态条目；仓库 About 更新为 `Local-first prompt workspace for DeepSeek Harness: search history, merge duplicates, keep one saved collection, pick from 12 scenario-based prompt packs, optimize prompts in the composer, and manage user/project AGENTS instructions with safe confirmed edits in a redesigned light/dark interface.`，topics 新增 `system-prompts`、`agents-md`、`ui-design`。中文 README 状态行按检查脚本要求写作 `当前版本 \`0.6.0\``；raw CDN 缓存刷新后于 2027-01-01T02:04:47Z 复验，`release:status` 的 `githubRepository` / `githubReadmes` / `githubRelease` 均为 OK。
- **市场（发布后核对 2027-01-01T01:57:56Z，02:04:47Z 复验）**：`npm run release:status` 退出 0（npm 发布门禁），`npmRegistry` 0.6.0 OK、`npmMirror` 0.6.0 OK、`awesomeListing` 已收录 OK；GitHub 三项 OK。
  - 实时目录 `awesomeCatalog` 当前条目仍为 `0.5.0`（catalog updated 2026-12-31）；`npmCatalog` `dsh-plugin-catalog@2026.1231.44690` 仍携带 `0.5.0`；本机市场缓存为 `0.5.0`（fetched 2026-12-31T23:52:13.907Z，仅供参考，不手改）。本次 0.6.0 于 01:55:44Z 发布，早于上游每日 npm 探测（每日约 02:23 UTC / 北京时间约 10:23 起），因此按流程等待 2027-01-01 当日构建刷新后再核对；**当前不可宣称 DSH 内置市场已更新到 0.6.0**，`--strict` 尚未通过。不手改目录/缓存，也不重复开 issue 或要求 dispatch；若当日定时构建未收录再按 runbook 处理。
  - 市场介绍更新 PR：#28667（0.5.2 的 6 点介绍）已合并；本次 0.6.0 的 7 点介绍新提交 [awesome-dsh-plugin PR #28737](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/28737)（branch `RayW999:update-dsh-my-prompt-description-060` → `main`；只改 `data/plugins/RayW999__dsh-my-prompt.yml`，+2/-2，包含新增的系统提示词第 6 点与界面改版第 7 点；当前 open/clean，待维护者审核合并）。
  - SkillPie：`skillpie.cn/api/plugins/index.json` 仍不含本插件（PR #8 已关闭未合并），属 inactive channel，N/A。

## 0.5.2（2026-12-31，场景精选库、意图搜索与宿主版本检测）

- **范围**：按用户明确要求扩充精选提示词库并重写分类/搜索；修复用户反馈的逐词搜索仍为 0 / “找不到这个精选提示词包”问题；同步改写插件市场介绍（简短的编号功能列表）。不改数据模型、不改会话日志读取与只读边界。
- **精选库与去重**：新增 `design-zh`（设计，30 条）与 `planning-zh`（计划与规划，30 条）；12 个场景包共 328 条原创提示词，加 CC0 中文合集 2171 条（上游 2172 条移除 1 条近似重复）与 LangGPT 11 条，共 14 包 / 2510 条全部唯一。旧 6 个 10 条小包已由场景包取代（消除 59 条与合集重复）。`npm run check` 精确去重 + `npm run check:packs` 全包近似去重均通过（0/0）。
- **分类与意图搜索**：场景包新增只用于检索的 `aliases`（中文同义入口 + 常见英文，≤40 项）；`GET /packs/search` 改为 `terms` 候选词拆分（`、 , ; /`、空格、“或/还是”）、口语填充词清洗、场景短名/分类/别名识别、OR 召回与相关度排序；多场景查询按场景轮询混排第一页，场景命中时过滤纯正文噪音；响应新增 `terms`、`scenes`（相关场景）。真实回归：`设计、计划、头脑风暴、规划` 得 221 条，第一页 30 条覆盖设计/计划与规划/头脑风暴三个场景；`设计`/`做设计`/`设计一个系统` 首选设计；`计划`/`规划`/`做计划`/`怎么规划` 首选举措；`设计评审` 关联设计/角色模拟/代码审查；`grill-me` 关联头脑风暴/写需求。
- **输入框入口**：精选分支 12 个场景卡片（含设计、计划与规划），可搜关键词/自然说法，结果上方显示可点击的“相关场景”按钮，每条可展开全文并替换/追加；空结果提供快捷搜索词。我的收藏分支保持原有查询语法、搜索范围、筛选、排序、分页与操作。
- **宿主版本检测**：`GET /packs` 返回 `searchVersion: 2`。本地软链场景下新 `client.js` 遇到仍运行旧 `index.js` 的 DSH 宿主时，旧宿主会把 `/packs/search` 误当 `/packs/:id`（id=`search`）返回 404；新界面现在识别后隐藏旧场景、跳过错误搜索并提示“完全退出并重新打开 DSH”，不再显示 0 条或“找不到这个精选提示词包”；搜索 catch 也识别 `404 + not_found`。
- **市场介绍**：`package.json`、`locale/en.json`、`locale/zh.json` 的描述改为用户确认的 6 点编号式简介（归档搜索 / 我的提示词 / 12 场景·328 条 + 2171 条合集 + 11 条 LangGPT / 对话框提示词双分支 / 对话框优化 / 本地优先与权限说明）。`awesome-dsh-plugin` 上游条目 `description.zh`/`description.en` 已在发布后提交 PR：[awesome-dsh-plugin PR #28667](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/28667)（branch `RayW999:update-dsh-my-prompt-description-052` → `main`；只改 `data/plugins/RayW999__dsh-my-prompt.yml`，+2/-2；当前 open，待维护者审核合并）。提交内容保留单行、句号结尾。
- **自动门禁（本地，2026-12-31）**：`npm run build`（client.js 316,524 bytes）、`npm run check`（26 files / 349 locale keys / 320 referenced strings）、`npm run check:packs`（14 packs / 2,510 items / 0 exact / 0 near-duplicate）、`node --test --test-isolation=none tests/*.test.mjs`（70/70）；11 个浏览器烟测通过（含 `设计、计划、头脑风暴、规划` 相关场景与混排、场景跳转、旧宿主提示重启、搜索/范围/合并重复/优化器/收藏/屏蔽/提示词包回归）；截图 `packs-overview.png`、`prompt-picker.png` 已更新。
- **npm 自动发布**：提交 `0eafde4 release: 0.5.2 scenario prompt library and intent search` 推送到 `main` 后，[Release run #21](https://github.com/RayW999/dsh-my-prompt/actions/runs/52985884837) 通过 OIDC trusted publishing 自动发布并 success（`Publish to npm` / `Wait for registry` / `Verify market directory presence` 全部 success）；`latest=0.5.2` 于 **2026-12-31T14:59:33.654Z**（北京时间 2026-12-31 22:59:33）生效，带 SLSA provenance attestation。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.5.2.tgz`（81 files；pack 5,802,477 bytes；unpacked 10,599,213 bytes；shasum `58d73572ef127ac63468380e5c3590b288704ffe`；integrity `sha512-Uw6lNJJopPahx6pWLCpIYp+VPZSGHPK2NInmaoCUljToe4vQa2v6ObXwwgyJ100vOKqQZX4anlCKExNM2kgJTw==`）。
  - 下载解包验证：包内 `package.json` 为 `0.5.2`、中文 locale 描述以新编号介绍开头；`node scripts/check.mjs` 通过（26 files / 349 locale keys / 320 referenced strings / client 316,524 bytes）；`node scripts/audit-packs.mjs` 通过（14 packs / 2,510 items / 0 exact duplicates / 0 near-duplicates）；`node --test --test-isolation=none tests/*.test.mjs` **70/70 通过**。
- **GitHub 版本与功能叙述**：创建 [GitHub Release v0.5.2](https://github.com/RayW999/dsh-my-prompt/releases/tag/v0.5.2)（2026-12-31T15:01:25Z 发布并成为最新版；tag `v0.5.2` 指向发布提交 `0eafde42713d6881cd6041d44d7aa69135a5f6ca`，notes 写场景精选库、意图搜索、宿主版本检测与安装/验证说明）。GitHub main 上两份 README 已切到 `0.5.2` 并新增 0.5.2 状态条目；仓库 About 更新为 `Local-first prompt workspace for DeepSeek Harness: search history, merge duplicates, keep one saved collection, pick from 12 scenario-based curated prompt packs (design, planning, code review and more), and optimize prompts in the composer.`，topics 补充 `prompt-scenarios` / `prompt-engineering` / `prompt-deduplication`。`release:status` 的 `githubRepository` / `githubReadmes` / `githubRelease` 均为 OK。
- **市场（发布后核对 2026-12-31T15:02:37Z）**：`npm run release:status` 退出 0（npm 发布门禁），`npmRegistry` 0.5.2 OK、`npmMirror` 0.5.2 OK、`awesomeListing` 已收录 OK；GitHub 三项 OK。
  - `npmCatalog` `dsh-plugin-catalog@2026.1231.44187` 当前仍携带 `0.5.0`；本机市场缓存为 `0.5.0`（fetched 2026-12-31T11:19:03.638Z，仅供参考，不手改）。实时目录 `awesomeCatalog` 本次核对下载超时（`release:status` 内部超时；另用 fetch 180s 与 curl compressed 120s 重试均超时，只收到 212,992 / 6,580,279 bytes），无法确认该行最新状态；按可见的 npm 目录证据与上一轮目录状态，DSH 市场目录尚未到 0.5.2，需等上游每日 npm 探测（每日约 02:23 UTC 起，北京时间约 10:23；最早预计 2027-01-01 起，实际以上游运行为准）。因此**当前不可宣称 DSH 内置市场已更新到 0.5.2**，`--strict` 尚未通过；不手改目录/缓存，也不重复开 issue 或要求 dispatch。
  - 介绍更新 PR #28667 已提交但尚未合并；合并后仅更新市场条目描述（版本仍由上游 npm 探测决定）。如果 PR 收到维护者修改意见，按评论修正后重推同一分支。
  - SkillPie：`skillpie.cn/api/plugins/index.json` 仍不含本插件（PR #8 已关闭未合并），属 inactive channel，N/A。

## 0.5.1（2026-12-31，提示词优化器升级与结果优先面板）

- **范围**：修复用户反馈的“优化器说明太多、结果与原稿相差不大”。不改数据模型、不改路由协议、不改其它功能，版本号从 0.5.0 升至 0.5.1。
- **优化器实质升级**：改写提示词从“提示词整理师”变为“提示词整理师 + 升级师”，默认不能只做同义改写、换词或调格式；要把草稿升级为可直接执行的提示词，按任务需要补全目标/交付物、输入与上下文、步骤或方法、约束优先级、输出格式、歧义或信息不足时的处理、验收与自检；同时保留原语言、事实、意图与范围，禁止编造具体事实/数据/来源/文件/API/版本号。审稿提示词改为“升级式审稿”：若第一版只是润色则必须补足执行要素，若已完整则只做必要修改，不把内容压回原稿。改写说明、自审修订、验收各上限为 4 条。保留“更精简 / 更具体 / 强化验收”三个方向的首轮引导。
- **结果优先面板**：输入区原位面板最前直接显示完整“优化后的提示词”（显示 +新增/−删除行数）；逐轮差异、优化说明（改写说明、自审修订、验收标准）和原始草稿默认折叠，点击摘要才展开；副标题同步改为升级为可执行提示词的叙述。
- **自动门禁**（2026-12-31 本地）：`npm run build`（client.js 278,889 bytes）、`npm run check`（26 files / 325 keys / 302 refs）、`node --test --test-isolation=none tests/*.test.mjs`（68/68），10 个合成数据 UI 烟测通过（含优化器结果优先/默认折叠、第二轮方向、替换草稿、保存到我的提示词，以及搜索/范围/合并重复/收藏/选择器/屏蔽/提示词包回归）；`assets/screenshots/optimize-preview.png` 与 `optimize-rounds.png` 已用新面板重新生成。
- **npm 自动发布**：提交 `1db8143 release: 0.5.1 optimizer upgrade and result-first panel` 推送到 `main` 后，[Release run #16](https://github.com/RayW999/dsh-my-prompt/actions/runs/52896313741) 通过 OIDC trusted publishing 自动发布并 success（Rebuild / Ensure bundle / Check / Test / Publish to npm / Wait for registry / Verify market directory presence 全部 success）；`latest=0.5.1` 于 **2026-12-31T03:49:36.675Z**（北京时间 2026-12-31 11:49:36）生效，带 SLSA provenance attestation。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.5.1.tgz`（74 files；pack 5,484,795 bytes；unpacked 9,914,908 bytes；shasum `1d9e6a11788b0be2211ff1d16e5b06a9ce78ffc7`；integrity `sha512-kYSuDzYVcsDjHTn3kCFDL1nlqfmGsCsk8U7hQ95TSkmXDWJFaMcHic2PSQcPGYkC5o0GmomCDQ7x5T9ASKZ/SQ==`）。
  - 下载解包验证：包内 `package.json` 为 `0.5.1`；`node scripts/check.mjs` 通过（26 files / 325 locale keys / 302 refs / client 278,889 bytes）；`node --test --test-isolation=none tests/*.test.mjs` **68/68 通过**。
- **GitHub 版本与功能叙述**：创建 [GitHub Release v0.5.1](https://github.com/RayW999/dsh-my-prompt/releases/tag/v0.5.1)（2026-12-31T03:50:29Z 发布并成为最新版；tag `v0.5.1` 指向发布提交 `1db8143a762a1e164de418adbf72d41a220d2108`，notes 写优化器实质升级、结果优先面板、显式安装命令与验证链接）。GitHub main 上两份 README 已切到 `0.5.1` 并新增 0.5.1 状态条目；优化器功能叙述、使用速览、截图与 `screenshots.json` 已在发布前的 `5aa1cd7` 更新，并包含在本次发布中。仓库 About description/topics 已覆盖当前功能（0.5.0 期间更新，本次核对仍匹配，无需改动）。`release:status` 的 `githubRepository` / `githubReadmes` / `githubRelease` 均为 OK。
- **市场（发布后核对 2026-12-31T03:50:35Z）**：`npm run release:status` 退出 0（npm 发布门禁），`npmRegistry` 0.5.1 OK、`npmMirror` 0.5.1 OK、`awesomeListing` 已收录 OK；GitHub 三项 OK。
  - `awesomeCatalog` 目录条目仍为 `0.5.0`（catalog updated 2026-12-30）；`npmCatalog` `dsh-plugin-catalog@2026.1230.43595` 也仍为 `0.5.0`；本机缓存为 `0.5.0`（fetched 2026-12-30T18:47:32.535Z，仅供参考，不手改）。0.5.0 已被上游每日 npm 探测收录（此前 issue #27083 的 0.4.2 滞后已解决）；本次 0.5.1 于 03:49:36Z 发布，晚于当前探测缓存，upstream 普通 push 构建不会重新探测 npm，需等下一次每日探测（每日约 02:23 UTC 起，北京时间约 10:23；预计 2027-01-01 起可更新，实际以上游运行为准）。因此**当前不可宣称 DSH 内置市场已更新到 0.5.1**，`--strict` 尚未通过；不手改目录/缓存，也不重复开 issue 或要求 dispatch。
  - SkillPie：`skillpie.cn/api/plugins/index.json` 仍不含本插件（PR #8 已关闭未合并），属 inactive channel，N/A。

## 0.5.0（2026-12-27，检索与整理增强前三段）

- **范围**：汇总 0.5.1 查询语法、0.5.2 搜索范围、0.5.3 合并重复视图；0.5.4–0.5.7（批量选择、复制全部、索引性能、精准跳转）仍待后续版本。
- **0.5.1 查询语法**：历史与我的提示词共用 `-word` / `-"phrase"` 排除、引号短语、`tag:`、`session:`、`after:`/`before:`；历史与收藏搜索栏下有中英文语法提示；精选包内搜索保持旧字面语义。
- **0.5.2 搜索范围**：我的提示词与输入框收藏选择器提供 全部（默认）/ 原文 / 备注 / 标签；范围仅约束自由关键词与高亮，结构过滤与显式筛选照常叠加；窄屏弹层钳制与加载更多过期响应保护。
- **0.5.3 合并重复视图**：历史提示词新增“合并重复”开关（默认关闭）；按规范化正文（CRLF/CR→LF + 首尾裁剪，其余大小写/内部空白敏感；纯附件不合并）折叠并保留全部出现位置；每处可精确复制原文、打开对应会话；统计与导出仍保留全部原始提示词；分页按组。
- **自动门禁**：`npm run build`（client.js 276,796 bytes）、`npm run check`（26 files / 323 keys / 300 refs）、`node --test --test-isolation=none tests/*.test.mjs`（63/63），10 个合成数据 UI 烟测通过；独立只读审核两轮最终 APPROVE（无 HIGH/MEDIUM）。
- **npm 自动发布**：提交 `f31a1c6 release: 0.5.0 query syntax, search scopes and merged duplicates` 推送到 `main` 后，[Release run #9](https://github.com/RayW999/dsh-my-prompt/actions/runs/52048971650) 通过 OIDC trusted publishing 自动发布并 success（Publish to npm / Wait for registry / Verify market directory presence 均 success）；`latest=0.5.0` 于 **2026-12-27T03:14:51.224Z**（北京时间 2026-12-27 11:14:51）生效，带 SLSA provenance attestation。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.5.0.tgz`（71 files；pack 5,244,465 bytes；unpacked 9,641,692 bytes；shasum `1cf417b8b5fe4914b695f739f10e1dc50cdee492`）。
  - 下载解包验证：包内 `package.json` 为 `0.5.0`；`node scripts/check.mjs` 通过（26 files / 323 locale keys / 300 refs / client 276,796 bytes）；`node --test --test-isolation=none tests/*.test.mjs` **63/63 通过**。
- **GitHub 版本与功能叙述**：2026-12-27 19:49 创建 [GitHub Release v0.5.0](https://github.com/RayW999/dsh-my-prompt/releases/tag/v0.5.0)（tag `v0.5.0` 指向发布提交 `f31a1c6`，notes 写查询语法、搜索范围、合并重复视图、显式安装命令与验证链接）。仓库 About description 更新为当前功能叙述并补充 `prompt-library` / `prompt-search` / `prompt-optimization` topics；两份 README 的 What it does/功能介绍、使用速览、留意、状态路线、安装 pin 与搜索/合并功能说明同步更新，并新增 `assets/screenshots/merged-duplicates.png`、将 `screenshots.json` 更新为 8 张覆盖新功能的截图；`package.json` 与 `locale/en.json`、`locale/zh.json` 功能描述同步。新增 `npm run release:status`（默认 npm 发布门禁 / `--strict` 全渠道门禁）纳入 `githubRepository`、`githubReadmes`、`githubRelease` 检查。
- **市场**：awesome-dsh-plugin 条目无版本字段且已收录（原始条目 HTTP 200；CI 的 Verify market directory presence success）。DSH 内置插件市场读取该站 `plugins.json`；2026-12-27 下午核对实时目录与本地缓存，`dsh-my-prompt` 的版本字段仍是 `0.4.2`：上游 2026-12-27 的定时构建于 02:29 UTC 启动（早于本次 03:14 UTC 发布）并在 07:27 UTC 用旧 npm 探测缓存发布，push 构建不重新探测。已开 [awesome-dsh-plugin issue #27083](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/issues/27083) 请求管理员执行单条目 targeted refresh；无管理员权限不能直接 dispatch。预计下一次 nightly（每日 02:23 UTC 起）探测后更新为 `0.5.0`；不影响 npm 上已发布的 `0.5.0` 或显式版本安装。
  - SkillPie 收录 [PR #8](https://github.com/skillpie/dsh-plugins/pull/8) 已于 2026-12-24T04:52:08Z 被维护者 `linchuncheng` 关闭未合并；2026-12-27 核对 `skillpie.cn/api/plugins/index.json` 仍不含 `dsh-my-prompt`，因此当前没有可更新的 SkillPie 版本条目；如后续需要重新投稿，再按仓库流程单独提交。

## 0.4.2（2026-12-24，npm 已发布，长草稿截断修复）

- **复现**：在一个全新空白会话内粘贴约 1,094 字草稿点击优化，第一轮显示“优化失败：模型输出被截断，请缩短提示词或重试。”；同一会话用 23 字短草稿可成功。根因是两段改写/自审每段 `MAX_OUTPUT_TOKENS` 只有 2048，较长草稿的完整 JSON 加推理输出会被截断。
- **修复**：`MAX_OUTPUT_TOKENS` 2048 → 8192；Host `/optimize` 超时 90s → 180s。用同一新会话、同一 1,094 字草稿重试，第 1 轮成功显示差异、改写说明、自审修订和验收标准。
- **npm 自动发布**：推送 `b67832d fix: raise optimizer output budget for long drafts` 后，[Release run #3](https://github.com/RayW999/dsh-my-prompt/actions/runs/51386255428) 通过 OIDC trusted publishing 自动发布并 success；`latest=0.4.2` 于 **2026-12-23T16:53:10.579Z**（北京时间 2026-12-24 00:53:10）生效。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.4.2.tgz`（69 files；unpacked 9,527,706 bytes；shasum `2472e355f54ff9d355bf6614094c427159f684db`）。
- **SkillPie PR #8**：分支 `add-dsh-my-prompt` 已更新到 `version: 0.4.2`（提交 `db745b3`）；PR 仍为 open，待合并。

## 自动发布流水线（2026-12-23 启用）

- `.github/workflows/release.yml` 在 `main` 每次推送时运行：重建 `client.js`、`npm run check`、`npm test`；若 `package.json` 版本尚未出现在 npm，则通过 OIDC 自动 `npm publish --access public --provenance`，随后等待 registry 并校验 npm `latest` 与 awesome 条目。
- npm trusted publisher 已配置：GitHub 仓库 `RayW999/dsh-my-prompt` / workflow `release.yml`；允许 `createPackage`（npm publish）与 `createStagedPackage`。不需要 `NPM_TOKEN` secret。
- 首次运行（提交 `73549de`，run #1）：**success**；当时 `0.4.1` 已发布，因此只运行校验、未重复发布。[运行记录](https://github.com/RayW999/dsh-my-prompt/actions/runs/51273412331)。
- 以后升级流程以 [RELEASE_RUNBOOK.md](RELEASE_RUNBOOK.md) 为准：更新版本 + 全部功能叙述（README 正文/使用速览/路线状态、`package.json`/`locale` 描述、本清单、screenshots/`screenshots.json`）→ `npm run build && npm run check && npm test` → commit/push `main` → Actions 自动发布 npm → 创建 GitHub Release `v<version>` 并更新 GitHub About → 用 `npm run release:status` / `--strict` 核对各渠道（npm、npm 目录、awesome/DSH 市场、GitHub README/About/Release、SkillPie）。npm 是版本源，awesome 条目无版本字段，DSH 市场版本由上游每日 npm 探测更新。

## 0.4.1（2026-12-23，npm 已发布，优化器截断误报修复）

- **修复**：`deepseek-v4.1-flash` 等推理模型在完整 JSON 已返回后仍可能以 `max-tokens` 结束。旧代码无条件把 `max-tokens` 判为“模型输出被截断”，导致每次优化都失败；现在先解析 JSON，完整则接受，只有输出确实不完整才报截断。
- **验证**：在真实 DSH 窗口用当前会话模型 `opencode-go/deepseek-v4.1-flash` 重试“帮我整理一份简洁的项目进展说明，保留关键事实。”，成功得到第 1 轮、逐轮差异、改写说明、自审修订与验收标准。
- **npm 发布**：`dsh-my-prompt@0.4.1` 于 **2026-12-23T06:59:15.735Z**（北京时间 14:59:15）上线，`dist-tags.latest` = `0.4.1`。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.4.1.tgz`（5,202,401 bytes / 69 files；unpacked 9,526,943 bytes；shasum `21521864bfb8ddf25b1640955a7c47f8df358cfd`）。
  - 下载解包验证：`node scripts/check.mjs` 通过；`node --test --test-isolation=none tests/*.test.mjs` **44/44 通过**。
- 源码提交：`5e7e003 fix: accept complete optimizer output on max-tokens finish`。

## 0.4.0（2026-12-23，npm 已发布）

- **npm 已发布**：`dsh-my-prompt@0.4.0` 于 **2026-12-23T06:16:11.820Z**（北京时间 14:16:11）上线，`dist-tags.latest` = `0.4.0`。
  - Tarball：`https://registry.npmjs.org/dsh-my-prompt/-/dsh-my-prompt-0.4.0.tgz`（5,202,010 bytes / 69 files；unpacked 9,525,866 bytes；shasum `40ef32d63e6267a2055f4a146942b8e064f42d74`）。
  - 下载解包验证：`node scripts/check.mjs` 通过（26 files / 301 locale keys / 278 refs / client 257,241 bytes）；`node --test --test-isolation=none tests/*.test.mjs` **44/44 通过**。
  - 干净 profile：临时 `DSH_HOME`，`dsh plugin --profile web add dsh-my-prompt@0.4.0` 成功（pnpm 11.28.5，3.1s）；`dsh --profile web --dump-config` 出现 `dsh-my-prompt`。
  - 发布过程：npm CLI 登录过期后先用 `npm login --auth-type=web` 重新登录为 `hidewellray`；再发起 `npm publish --access public`，在浏览器完成 **Use security key** 确认；registry 约 2 分钟后可查。两份 README 的安装说明已更新为 `@0.4.0`。
- 0.4.0 功能：统一“我的提示词”收藏集合与三标签工作台；8 个开源中文包（2243 条）；输入框多轮优化（整理师改写 → 审稿人自审，自研 JSON 协议，三轮方向 `tight` / `concrete` / `verify`，逐轮 diff）；输入框“提示词”菜单（搜索/筛选/排序/分页，替换或追加）。
- **awesome-dsh-plugin 已收录**：PR [#25613](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/pull/25613) 于 2026-12-22T19:47:07Z 被 `fkysly` 合并；`Submission gate` 与 `check` 均为 success；upstream `data/plugins/RayW999__dsh-my-prompt.yml` 可访问（HTTP 200）。PR 只新增该条目文件，fork 内 README 生成校验通过（16871 entries）。
- SkillPie 市场：已提交 [PR #8](https://github.com/skillpie/dsh-plugins/pull/8)（open，等待维护者审核合并；只改 `dsh-plugins-plugin/plugins.json` 新增 `dsh-my-prompt@0.4.1` 条目，+20 行）。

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

### awesome-dsh-plugin：已收录（PR #25613 已合并）

- 合并时间：2026-12-22T19:47:07Z（北京时间 2026-12-23 03:47:07）；合并人 `fkysly`；两个检查均 success。
- 收录条目：`data/plugins/RayW999__dsh-my-prompt.yml`。以下为提交时的草稿内容：

  ```yaml
  url: https://github.com/RayW999/dsh-my-prompt
  name: RayW999/dsh-my-prompt
  category: session
  description:
    en: 'Archives the human prompts you sent across sessions in the current DeepSeek Harness profile into a local, read-only index with search, one-click copy, favorites, tags, notes, filters and Markdown/JSON export, plus a personal prompt library and bundled Chinese prompt packs.'
    zh: '把当前 DeepSeek Harness profile 里各个会话发过的人工提示词收进本地只读档案，支持搜索、一键复制、收藏、标签、备注、筛选以及 Markdown / JSON 导出；还有独立的个人提示词库和内置中文精选提示词包。'
  icon: https://raw.githubusercontent.com/RayW999/dsh-my-prompt/main/assets/icon.png
  ```

- 投稿记录与 PR 正文见 `local/awesome-submission.md`；README 已更新为已收录。

### SkillPie 精选：已提交 PR #8（等审核）

- 索引：`https://skillpie.cn/api/plugins/index.json`（当前 profile 的 plugin-market 索引）；条目来自 npm。
- 提交：Fork `RayW999/dsh-plugins` 分支 `add-dsh-my-prompt`（提交 `2ba4fac`）→ [skillpie/dsh-plugins PR #8](https://github.com/skillpie/dsh-plugins/pull/8)，open / mergeable clean。
- 条目：`dsh-plugins-plugin/plugins.json` 中 `dsh-my-prompt`（`title: 我的提示词`、`version: 0.4.2`、`category: session`、7 个标签、中英文描述、icon）；JSON 校验通过，entries 从 11 增至 12。
- 记录见 `local/skillpie-submission.md` 和 `local/skillpie-entry.json`。
- 合并后 `skillpie.cn/api/plugins/index.json` 才会出现 `dsh-my-prompt`；目前尚未合并。

## 不要做

- 不要重复提交已合并的 awesome 条目；如需修改，只更新自己的 `data/plugins/RayW999__dsh-my-prompt.yml` 并开新 PR。
- 不要用真实提示词/用户名/余额/私有仓库做截图或示例。
- 不要手改 awesome 列表生成的 README；一个 PR 只加自己的条目文件。
