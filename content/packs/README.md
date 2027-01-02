# 内置精选提示词（场景包 + 开源合集）

这里的 15 个中文提示词包随插件发布，只读、离线可用：13 个场景包 + 2 个开源合集。可以浏览、搜索、复制，或收藏到“我的提示词”成为可编辑副本。对话输入框的“提示词”按钮默认打开“精选提示词”分支：先选场景，再选一条提示词，通常 3 次点击内完成“替换草稿”或“追加到草稿”；也可以直接搜索，搜索会理解中文列举、自然说法和场景同义词（见下文）。

## 活跃包

| 顺序 | 包 id | 名称 | 条目 | 文件 | 来源 / 许可证 |
| ---: | --- | --- | ---: | --- | --- |
| 1 | `requirements-zh` | 写需求 · 从想法到可执行需求 | 30 | `requirements-zh.json` | 本项目原创，MIT |
| 2 | `brainstorm-zh` | 头脑风暴 · 挖掘灵感与压力测试 | 30 | `brainstorm-zh.json` | 本项目原创，MIT |
| 3 | `analysis-zh` | 分析决策 · 拆问题、看证据、做选择 | 30 | `analysis-zh.json` | 本项目原创，MIT |
| 4 | `code-zh` | 代码审查 · 工程质检与排障 | 32 | `code-zh.json` | 本项目原创，MIT |
| 5 | `design-zh` | 设计 · 产品、体验与系统方案 | 30 | `design-zh.json` | 本项目原创，MIT |
| 6 | `planning-zh` | 计划与规划 · 从目标到执行 | 30 | `planning-zh.json` | 本项目原创，MIT |
| 7 | `writing-zh` | 写作表达 · 改写、结构与文档 | 28 | `writing-zh.json` | 本项目原创，MIT |
| 8 | `work-zh` | 工作沟通 · 职场协作与表达 | 26 | `work-zh.json` | 本项目原创，MIT |
| 9 | `learning-zh` | 学习理解 · 把知识真正学会 | 24 | `learning-zh.json` | 本项目原创，MIT |
| 10 | `research-zh` | 调研核实 · 找资料、辨真伪、成结论 | 24 | `research-zh.json` | 本项目原创，MIT |
| 11 | `role-zh` | 角色模拟 · 换个视角对话 | 20 | `role-zh.json` | 本项目原创，MIT |
| 12 | `template-zh` | 提示词工程 · 设计、诊断与评估 | 24 | `template-zh.json` | 本项目原创，MIT |
| 13 | `writing-frameworks-zh` | 写作框架 · 20 套经典写法与改稿主编 | 22 | `writing-frameworks-zh.json` | 本项目原创，MIT（方法名称与出处仅作引用） |
| 100 | `open-zh` | 开源中文提示词合集 | 2171 | `open-zh.json` | [`CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN`](https://github.com/CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN)（上游 [`f/prompts.chat`](https://github.com/f/prompts.chat)），CC0-1.0 |
| 110 | `langgpt-zh` | LangGPT 角色提示词 | 11 | `langgpt-zh.json` | [`langgptai/LangGPT`](https://github.com/langgptai/LangGPT)，Apache-2.0 |

共 **2532 条**包内条目，**2532 条唯一正文**（精确去重与近似去重后均无重复）。其中 13 个场景包是 350 条本项目原创中文提示词（含新增的 22 条写作框架包），`open-zh` 是去重后的 2171 条 CC0 中文合集（上游 2172 条中移除 1 条近似重复），`langgpt-zh` 是 11 条 Apache-2.0 中文角色提示词。

旧版的 6 个 10 条小包（`writing-zh`、`work-zh`、`learning-zh`、`code-zh`、`role-zh`、`template-zh` 的旧内容）已由场景包取代并移出活跃列表；它们原本有 59 条与 `open-zh` 重复，移除后既消除了这些重复，也保留了 CC0 合集。`open-zh` 内部还有一对仅差“另起一份清单 / 另起一个清单”的近似重复（`open-0164` 与 `open-0200`），已移除后一条，活跃合集为 2171 条。已收藏到“我的提示词”的旧副本仍是普通可编辑条目，不会丢失。

## 场景分类

- **写需求**：需求澄清（含 grill-me 式需求访谈）、PRD、验收标准、任务拆解、需求评审、变更控制。
- **头脑风暴**：深度访谈（含 `grill-me` 设计树逐轮盘问、单问题追问、目标挖掘、反面质询）、发散创意、收敛评估、定位命名、方案构思。
- **分析决策**：问题诊断（5 Whys、鱼骨图、假设树）、数据分析（口径、SQL 草案、A/B、漏斗）、商业分析、决策评估、复盘。
- **代码审查**：PR 审查（阻塞/建议/可选）、安全与性能、测试验收、调试排障、架构与数据。
- **设计**：产品与体验设计（用户旅程、信息架构、交互流程、原型、可用性测试、体验原则）、视觉与内容设计（布局层级、设计系统/tokens、微文案、品牌情绪板）、系统与架构设计（架构方案、接口、数据模型、技术选型、可靠性/安全）、流程与方案设计（业务流程、运营活动、SOP、协作机制、激励规则）、设计评审（评审清单、取舍记录、可访问性、风险预演、方案对比）、设计沟通与交付（提案、设计文档、开发说明、验收标准、复盘）。
- **计划与规划**：目标与路线（目标澄清、OKR、路线图/里程碑、阶段规划、取舍）、项目与执行计划（项目计划/WBS、倒排、资源预算、RACI、迭代排期、追赶计划）、学习与成长规划、职业与个人规划、活动与旅行规划、复盘与调整（月度复盘、执行诊断、偏差复盘、时间精力审计、风险预案、计划瘦身）。
- **写作表达**：改写润色、结构大纲、技术文档、商务文案、学术科普、校对。
- **写作框架**：20 套公开写作方法（开头与标题、结构骨架、句子手术、载体与协作四类，含 BLUF、关键词主题、4U、滑梯式写作、金字塔原理、SCQA、AIDA、PAS、PASTOR、皮克斯故事法则、奥格威、奥威尔、海明威、津瑟、像说话一样写作、为忙碌的读者写作、Stripe 写作文化、亚马逊六页备忘录、Basecamp、Google 技术写作）逐条转写为可执行提示词；另有“选择与总控”子分类的两条：按卡点选框架决策表与“写作主编”改稿总控。
- **工作沟通**：邮件消息、会议协作、汇报表达、反馈面谈、求职面试、职业规划。
- **学习理解**：概念讲解、深度学习、阅读研究、练习测验、学习计划、元认知。
- **调研核实**：研究设计、信息检索、来源核验、问卷访谈、证据综合、写作引用。
- **角色模拟**：顾问教练、对话模拟、创作角色、评审角色、日常帮手。
- **提示词工程**：提示词设计、提示词诊断、评估测试、系统提示、结构化输出、Agent 与工具。

场景包的顺序由 `order` 决定：场景包为 `1–13`，两个开源合集为 `100/110`。输入框的选择器以 `order < 100` 区分场景卡片与“更多合集”。

## 原创与来源说明

13 个场景包是**原创中文场景提示词**：由本项目对公开提示词库的场景、方法和常见模式做调研后重新编写，不是对第三方文案的逐字复制或批量翻译。参与调研的来源包括：

- [`f/prompts.chat`](https://github.com/f/prompts.chat)：提示词内容以 CC0-1.0 发布；其中文合集（上游 2172 条）经去重后收录在 `open-zh`（通过 [`CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN`](https://github.com/CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN)，commit `bcf42e68a525216f875a9bd5f99541abcca154ea`）。
- [`github/awesome-copilot`](https://github.com/github/awesome-copilot)（MIT）：代码审查、规格、任务拆解、重构、测试与工程评审工作流。
- [`mattpocock/skills`](https://github.com/mattpocock/skills)（MIT）：`grill-me` / `grilling` 的设计树、逐轮前沿问题、推荐答案与等待确认方法；场景包中的 `req-grill-me`、`brain-grill-me` 是中文原创改写。
- [`langgptai/LangGPT`](https://github.com/langgptai/LangGPT)（Apache-2.0）：结构化角色/模板方法；其 11 条中文提示词原样收录在 `langgpt-zh`。
- [`dair-ai/Prompt-Engineering-Guide`](https://github.com/dair-ai/Prompt-Engineering-Guide)（MIT）：提示词模式、评估与边界设计。
- **公开写作方法**：写作框架包（`writing-frameworks-zh`）引用 20 套公开写作方法的名称、作者与出处（如 Emma Coats 的皮克斯故事法则、David Ogilvy《如何写作》备忘录、George Orwell《政治与英语》六条规则、Barbara Minto 的金字塔原理 / SCQA、AIDA、PAS、PASTOR、4U、海明威星报规范、William Zinsser《写作法宝》、Paul Graham《像说话一样写作》、Todd Rogers / Jessica Lasky-Fink《为忙碌的读者而写作》、Stripe 写作文化、Amazon 六页备忘录、Basecamp 指南、Google Technical Writing One）。这些名称与出处仅作方法引用；提示词正文、步骤与自检为本项目原创改写，不收录原图整理者的示例改写、人物照片、原文引语或未授权案例。
- PromptBase、FlowGPT、AIPRM 等商业/社区提示词市场：仅用于观察场景命名与用户任务分类，**没有复制其内容**；不收录付费内容、商业 AI 产品系统提示词或未明确授权的第三方提示词。

每个场景包在 `source.note` 中声明原创与调研来源，`repository` 指向本项目；`open-zh` 与 `langgpt-zh` 保留原始仓库、作者、commit 与许可证。

## 去重与校验

- **精确去重**：`promptFingerprint` 对正文做 Unicode NFKC、转小写并去掉空白、标点和符号后比较。`npm run check` 会对全部活跃包做精确重复检查；任何跨包重复都会使检查失败（当前 15 包 / 2532 条）。
- **近似去重**：`npm run check:packs` 运行 `scripts/audit-packs.mjs`。它先做精确重复检查，再用字符 5-gram 的 Jaccard ≥ 0.72（或较短文本包含度 ≥ 0.90 且共享 80 个以上 shingle）检查**全部活跃包**的近似重复对并通过退出码强制门禁；当前为 0 对（15 包 / 2532 条）。
- **数据约束**：`version` 形如 `1.0.0`；`id` 只用小写字母、数字和连字符；`name` ≤ 80 字符，`description` ≤ 300 字符，`category` ≤ 40 字符；可选 `aliases` 最多 40 个、每个 ≤ 40 字符（用于搜索场景识别，不是展示标签）；每条 `text` ≤ 100,000 字符；同一包内 item id 唯一。
- **使用入口**：`GET /packs` 只返回摘要（含 `aliases`）与 `searchVersion: 2`；客户端发现 `searchVersion` 缺失（DSH 宿主进程仍在运行旧版 `index.js`）时不再把 `/packs/search` 的 404 当成“找不到精选包”，而是隐藏旧场景并显示“需要重启 DSH”的提示；`GET /packs/:id?q=&category=&page=&pageSize=` 返回包内详情，`q` 仍是字面 AND/引号短语；`GET /packs/search?q=&page=&pageSize=` 跨全部活跃包搜索；`POST /library/from-pack` 收藏单条 / 全部 / 当前筛选结果。
- **搜索规则（v2）**：`/packs/search` 是面向“找提示词”的探索式搜索，不是严格过滤：
  - `、 , ， ; ； / |`、换行、空格以及“或 / 或者 / 还是”把查询拆成多个候选词；多个词按 **OR** 召回、按匹配分累加排序（不是“必须同时包含”）。
  - 去掉常见口语填充词/疑问词（如“做…、怎么写…、怎么规划、帮我写一份…、如何、一个/一份”等），所以“做设计”“怎么规划”“帮我写一份需求文档”会按“设计”“规划”“需求文档”处理。
  - 每个词先匹配场景：场景包的短名称/分类命中或**精确别名**命中加 24 分（`meta`），仅靠包含关系命中的别名加 16 分（`alias`）；再叠加条目标题（12 分，且多字查询命中场景包标题额外 +10）、条目标签/分类（6）、备注（2）、正文（1）。场景包命中会先展示该场景的提示词，不会被旧合集里大量只在正文提到该词的条目淹没；存在场景命中时，纯正文提及的非场景条目会被过滤掉。相关场景（`scenes`）排序也先按名称/分类/精确别名命中，再按候选词首次出现顺序与包顺序。
  - 多词命中多个场景时，按查询词顺序对相关场景轮询取词条，第一页会混合展示设计、计划与规划、头脑风暴等多个方向；单场景查询按相关度排序，场景内标题命中的条目靠前。
  - 响应新增 `terms` 和 `scenes`（命中的相关场景 `{id,name,itemCount}`；单关键词查询为 3 字以上时，会把其他场景中标题直接命中的场景补进相关场景，最多 4 个）；结果仍含 `packId/packName`、`total/page/pageSize/hasMore`，相同正文跨包去重（保留分数更高者）。`packDetail` 的 `q` 不改变。
  - 例：“设计、计划、头脑风暴、规划”会解析为 `['设计','计划','头脑风暴','规划']`，相关场景为 `design-zh / planning-zh / brainstorm-zh`，第一页每个场景都有条目；“做设计”命中 `design-zh`，“怎么规划”命中 `planning-zh`，“grill-me”命中 `brainstorm-zh` 并带出 `req-grill-me`；“设计评审”的相关场景为设计、角色模拟、代码审查。

## 包格式

```json
{
  "id": "requirements-zh",
  "version": "1.0.0",
  "name": "写需求 · 从想法到可执行需求",
  "description": "30 条中文场景提示词：需求澄清、PRD、验收标准、任务拆解、需求评审与变更控制。",
  "language": "zh",
  "category": "产品与需求",
  "tags": ["写需求", "PRD", "验收标准", "任务拆解", "需求评审"],
  "aliases": ["写需求", "需求", "需求分析", "需求文档", "PRD", "需求澄清", "写PRD", "requirements"],
  "order": 1,
  "source": {
    "repository": "RayW999/dsh-my-prompt",
    "url": "https://github.com/RayW999/dsh-my-prompt",
    "license": "MIT",
    "author": "dsh-my-prompt contributors",
    "note": "原创中文场景提示词：基于公开提示词库与方法的场景研究重新编写，非逐字复制第三方内容。"
  },
  "items": [
    {
      "id": "req-grill-me",
      "title": "grill-me：逐轮盘问我的需求",
      "text": "正文",
      "category": "需求澄清",
      "tags": ["grill-me", "需求澄清", "访谈"],
      "note": "先粘贴一段粗略想法；让模型一次只问一组问题，等回答后再继续。"
    }
  ]
}
```

条目字段与收藏集合共用同一套长度上限，仅接受 `id/title/text/category/tags/note`；`source` 不参与内容 hash。内容 hash 只覆盖标题、正文、分类、标签和备注，用于检测包更新与用户修改。
