# 内置精选提示词（开源中文合集）

这里的 8 个中文提示词包随插件发布，只读、离线可用。可以浏览、搜索、复制，或收藏到“我的提示词”成为可编辑副本。

## 内容来源

| 包 | 条目 | 来源 | 许可证 |
| --- | ---: | --- | --- |
| 写作与表达 / 工作与效率 / 学习与思考 / 编程与技术 / 角色与对话 / 结构化模板 | 6 × 10 = 60 | [`CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN`](https://github.com/CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN)（上游 [`f/prompts.chat`](https://github.com/f/prompts.chat)） | CC0-1.0 |
| 开源中文提示词合集 | 2172 | 同上（完整上游中文合集，commit `bcf42e68a525216f875a9bd5f99541abcca154ea`） | CC0-1.0 |
| LangGPT 角色提示词 | 11 | [`langgptai/LangGPT`](https://github.com/langgptai/LangGPT) 的 `Prompts/`（commit `c8864d748e7cb8437427721eed756f6e578e6c9b`） | Apache-2.0 |

共 2243 条包内条目，去重后 2183 条提示词（6 个精选包是从完整合集里再次选出的 60 条）。完整合集使用 `chatgpt_prompts-zh-CN.json`；没有使用 AIPRM 快照，没有收录商业 AI 产品的系统提示词，也没有抓取付费提示词市场的内容。

每个包的 `source` 字段记录仓库、原始链接、上游、许可证、作者和 commit；包卡片、包详情和收藏副本都会显示来源。

## 分类

- **写作与表达**：写作导师、技术写作、研究增强、改写润色、学术写作、提案、短篇小说、标题、校对。
- **工作与效率**：邮件、会议摘要、笔记整理、产品经理、简历、面试、职业教练、演讲、日报。
- **学习与思考**：苏格拉底导师、类比讲解、阅读分析、数学与机器学习、编程引导、测验、学习计划。
- **编程与技术**：代码审查、Bug 排查、单元测试、SPA 调试、正则、SQL、GitHub、代码翻译、Linux 终端。
- **角色与对话**：面试官、编剧、影评、角色扮演、社交媒体、SEO、翻译、评论。
- **结构化模板**：C.R.A.F.T. 提示词生成、增强与迭代优化、主提示词架构、Lyra 顾问、PRD、产品头脑风暴、5 Why 根因分析。
- **开源中文提示词合集**：完整 2172 条，按标题关键词粗分为编程与技术、写作与表达、学习与教育、工作与商业、角色与对话、创意与图像、提示词与模板、生活与健康、工具与模拟、更多。
- **LangGPT 角色提示词**：11 条中文角色提示词（巴菲特、曾国藩、段永平、梵高、马斯克、权力结构诊断、小红书等）。

## 包格式

```json
{
  "id": "writing-zh",
  "version": "2.0.0",
  "name": "写作与表达",
  "description": "一句话简介",
  "language": "zh",
  "category": "写作",
  "tags": ["写作", "编辑"],
  "order": 1,
  "source": {
    "repository": "CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN",
    "url": "https://github.com/CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN",
    "upstream": "https://github.com/f/prompts.chat",
    "license": "CC0-1.0",
    "author": "prompts.chat contributors; Chinese translation by CHENJIAMIAN",
    "commit": "bcf42e68a525216f875a9bd5f99541abcca154ea",
    "note": "从 CC0 中文提示词合集精选；使用前请补全占位符。"
  },
  "items": [
    {
      "id": "ai-writing-tutor",
      "title": "AI 写作导师",
      "text": "正文",
      "category": "反馈",
      "tags": ["写作", "导师", "反馈"],
      "note": ""
    }
  ]
}
```

`id` 只能使用小写字母、数字和连字符；`version` 形如 `2.0.0`；`language` 目前只接受 `zh`。条目字段与收藏集合共用同一套长度上限（正文 100,000 字符）。`source` 不参与内容 hash；内容 hash 只覆盖标题、正文、分类、标签和备注，用于检测包更新与用户修改。

`GET /packs/:id` 支持 `page` / `pageSize`（默认 40，最大 100），返回 `total`（筛选后的总数）、`matchedItemIds`、`page`、`pageSize` 和 `hasMore`。`matchedItemIds` 用于“收藏当前筛选结果”，不受当前已加载页限制。
