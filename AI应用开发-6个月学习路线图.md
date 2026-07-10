# AI 应用开发 — 在职 6 个月转行路线图

> 适用对象：TypeScript/前端背景，32 岁在职，每晚 + 周末学习  
> 目标岗位：AI 应用开发工程师 / AI 全栈开发（广州/深圳起步 18-28k）  
> 核心原则：**用 TypeScript 切入，用 Python 补强，用项目说话**

---

## 总览

| 阶段    | 核心主题                 | 每周投入  | 产出项目           |
| ----- | -------------------- | ----- | -------------- |
| 第 1 月 | LLM 基础 + Prompt 工程   | 15h/周 | AI 聊天助手        |
| 第 2 月 | RAG 检索增强生成           | 15h/周 | 知识库问答系统        |
| 第 3 月 | AI Agent + 工具调用      | 15h/周 | 多工具智能 Agent    |
| 第 4 月 | 全栈 AI 应用 + Python 入门 | 15h/周 | AI SaaS 产品 MVP |
| 第 5 月 | 进阶技术 + 性能优化          | 15h/周 | 生产级 AI 应用      |
| 第 6 月 | 简历 + 面试准备            | 10h/周 | 3 个可展示项目       |

---

## 第 1 个月：LLM 基础 + Prompt 工程

**目标**：理解大模型工作原理，能用 API 构建智能对话应用。

### 第 1 周 | 大模型基础认知

- [ ] 了解 GPT / Claude / 文心一言等主流模型的能力边界与定价
- [ ] 理解 token、temperature、top_p、system prompt 概念
- [ ] 注册 OpenAI / Anthropic API，拿到 key 跑第一个 Hello World
- [ ] **动手**：用 fetch 调一次 chat completion，在终端打印结果

### 第 2 周 | Prompt 工程

- [ ] 掌握 few-shot、chain-of-thought、role-based prompting
- [ ] 学会用 prompt 控制输出格式（JSON schema、结构化输出）
- [ ] 阅读 [OpenAI Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering)
- [ ] **动手**：写一个能解析自然语言并返回结构化 JSON 的命令行工具

### 第 3 周 | Vercel AI SDK 入门

- [ ] 理解 streaming response 机制（和普通 HTTP 请求的区别）
- [ ] 用 Vercel AI SDK (`ai` + `@ai-sdk/openai`) 搭建第一个 chat 应用
- [ ] 掌握 `useChat` hook、工具调用（tool calling）基础
- [ ] **动手**：Next.js + AI SDK 搭建一个流式对话网页

### 第 4 周 | 项目一：AI 聊天助手

- [ ] 实现对话历史管理（上下文窗口控制）
- [ ] 支持多轮对话 + 角色预设（system prompt 切换）
- [ ] 添加 Markdown 渲染、代码高亮
- [ ] **产出**：一个可部署的 AI 聊天网页应用（放 GitHub + Vercel）

**本月关键工具**：OpenAI API、Vercel AI SDK、Next.js

---

## 第 2 个月：RAG 检索增强生成

**目标**：掌握让 AI "读私有数据"的核心技术，这是企业级 AI 最常用的模式。

### 第 1 周 | 向量 + 嵌入基础

- [ ] 理解 embedding 概念（文本 → 向量）
- [ ] 用 OpenAI `text-embedding-3-small` 生成 embedding
- [ ] 理解余弦相似度、向量检索原理
- [ ] **动手**：写脚本把一段文档切片、embedding 化、存到内存数组

### 第 2 周 | 向量数据库

- [ ] 选择一个向量数据库：Pinecone（云）/ Chroma（本地）/ Qdrant（自部署）
- [ ] 掌握文档分块（chunking）策略：固定大小 vs 语义分块
- [ ] 理解 metadata filtering
- [ ] **动手**：把一本 PDF/电子书 导入向量库，实现语义搜索

### 第 3 周 | LangChain.js RAG 全流程

- [ ] 用 LangChain.js 搭完整 RAG pipeline：加载 → 分块 → embedding → 存储 → 检索 → 生成
- [ ] 理解 retrievers、chains、prompt templates
- [ ] 掌握基于对话历史的上下文召回（conversational retrieval）
- [ ] **动手**：RAG pipeline 原型

### 第 4 周 | 项目二：私有知识库问答系统

- [ ] 支持用户上传 PDF / Markdown / 网页链接
- [ ] 实现文档管理（增删改查）
- [ ] 问答时引用原文来源（source citation）
- [ ] 流式输出答案
- [ ] **产出**：一个支持私有数据的智能问答系统（展示"企业知识库"场景）

**本月关键工具**：LangChain.js、OpenAI Embeddings、Pinecone/Chroma

---

## 第 3 个月：AI Agent + 工具调用

**目标**：让 AI 不仅能"聊"，还能"干活"——查天气、搜网页、写代码、调 API。

### 第 1 周 | 工具调用（Function Calling / Tool Use）

- [ ] 深入理解 OpenAI function calling 机制
- [ ] 用 Vercel AI SDK 的 `tool()` 函数定义和注册工具
- [ ] 掌握工具调用的错误处理和重试
- [ ] **动手**：做一个能查天气 + 计算数学 + 搜索的 AI 助手

### 第 2 周 | AI Agent 架构

- [ ] 理解 ReAct（Reasoning + Acting）模式
- [ ] 用 LangChain.js AgentExecutor 构建 Agent
- [ ] 掌握 Agent 的规划-执行-观察循环
- [ ] **动手**：一个能用 Google Search + 网页抓取的调研 Agent

### 第 3 周 | 多 Agent 协作

- [ ] 了解多 Agent 模式：顺序执行、并行执行、动态路由
- [ ] 掌握 agent handoff 概念
- [ ] 探索 LangGraph 基础（state graph）
- [ ] **动手**：两个 Agent 协作——一个做研究、一个写总结

### 第 4 周 | 项目三：多工具智能 Agent

- [ ] 集成至少 4 个工具：搜索、代码执行、文件读写、数据查询
- [ ] 实现 Agent 自主决策使用哪个工具
- [ ] 展示 Agent 的"思考过程"（thinking trace）
- [ ] **产出**：一个能自主决策的多工具 AI Agent（面试王牌项目）

**本月关键工具**：Function Calling、LangChain.js Agent、LangGraph

---

## 第 4 个月：全栈 AI 应用 + Python 入门

**目标**：把 AI 能力包装成完整产品，同时补齐 Python 短板。

### 第 1 周 | Python 速成（针对 TS 开发者）

- [ ] Python 语法对照 TS（类型、函数、异步、模块）
- [ ] 掌握 NumPy 基础（数组操作、矩阵运算）
- [ ] 掌握 Pandas 基础（DataFrame、数据清洗、CSV 读写）
- [ ] **对比学习法**：每学一个 Python 概念，写对应的 TS 版本，加深理解

### 第 2 周 | Python AI 工具链

- [ ] 用 Python 调用 OpenAI / Anthropic API（`openai` 库）
- [ ] 了解 LangChain Python 版的差异
- [ ] 用 Python 实现一个简单的 embedding + 向量搜索 pipeline
- [ ] **动手**：把第 2 个月的 RAG 项目用 Python 重写一遍

### 第 3 周 | 全栈 AI SaaS 架构

- [ ] Next.js 全栈架构：API Routes + Server Actions + 数据库
- [ ] 用户认证（NextAuth.js / Clerk）
- [ ] 数据库选型：PostgreSQL（pgvector 存向量）
- [ ] 额度管理（API token 消耗控制）
- [ ] **动手**：搭建 SaaS 脚手架（登录 + 仪表盘）

### 第 4 周 | 项目四：AI SaaS MVP

- [ ] 选题建议（选一个）：
  - AI 文案生成器（电商场景 — 你懂电商）
  - AI 代码审查助手（开发场景）
  - AI 简历优化器（求职场景）
- [ ] 实现完整流程：注册 → 创建项目 → 使用 AI → 查看结果 → 导出
- [ ] 部署上线（Vercel + Supabase）
- [ ] **产出**：一个可演示的 AI SaaS 产品（可直接放简历链接）

**本月关键工具**：Python、Pandas、Next.js、NextAuth、Supabase/PostgreSQL

---

## 第 5 个月：进阶 + 性能优化

**目标**：让项目从"demo"变成"能抗压的生产级应用"。

### 第 1 周 | 流式处理 + 并发优化

- [ ] 深入理解 SSE（Server-Sent Events）vs WebSocket
- [ ] 掌握 streaming 下的错误处理、重连、断点续传
- [ ] 优化大量并发 AI 请求的处理策略（队列、限流）
- [ ] **动手**：给已有项目加上请求队列和速率限制

### 第 2 周 | 模型微调入门（了解即可）

- [ ] 理解 fine-tuning vs prompt engineering 的取舍
- [ ] 了解 LoRA、QLoRA 概念（不需要手写代码）
- [ ] 了解何时用微调、何时用 RAG（而不是啥都微调）
- [ ] **非必需**：这周是知识储备，不要求产出代码

### 第 3 周 | AI 应用的可观测性

- [ ] 集成 Langfuse / LangSmith 做 tracing + 监控
- [ ] 掌握 token 消耗监控、成本分析
- [ ] 了解 AI 应用的质量评估（RAGAS 等）
- [ ] **动手**：给 RAG 项目加上 tracing，能看每次查询的 token 消耗

### 第 4 周 | 项目五：生产级 AI 应用

- [ ] 把第 4 个月的 SaaS 升级：加 tracing、加限流、加错误监控
- [ ] 编写 README（技术栈、架构图、部署文档）
- [ ] 录制 2 分钟 demo 视频
- [ ] **产出**：一个"面试官挑不出毛病"的生产级项目

**本月关键工具**：Langfuse/LangSmith、SSE、Rate Limiting

---

## 第 6 个月：简历 + 面试

**目标**：把前 5 个月的积累变成 offer。

### 第 1 周 | 简历重构

- [ ] 把 3 个核心项目写入简历（AI 聊天助手、RAG 问答系统、AI Agent）
- [ ] 用 AI 方向的关键词重写过往经历（强调"数据驱动的交互"、"高性能实时应用"）
- [ ] 准备英文简历（外企/大厂 AI 部门通常需要）
- [ ] **关键**：简历里放项目链接（GitHub + 线上 demo），比写一万字都强

### 第 2 周 | 面试准备

- [ ] 准备 RAG 完整流程的讲解（5 分钟能讲清楚分块→embedding→检索→生成）
- [ ] 准备 Agent 架构的讲解（ReAct 循环、工具调用机制）
- [ ] 刷 20 道常见 AI 面试题（为什么用 RAG 而不是微调、embedding 维度怎么选、chunk size 怎么定）
- [ ] 准备"为什么从游戏转 AI"的回答——你已经有了：**用工程经验做 AI 落地，不卷算法**

### 第 3 周 | 目标公司调研 + 投递

- [ ] 整理广州/深圳/远程的 AI 应用开发岗位（猎聘、BOSS直聘、脉脉）
- [ ] 优先投 AI 初创公司（要求全栈 + 能落地，最看重项目经验）
- [ ] 同步关注传统企业的 AI 部门（金融、医疗、电商 —— AI + 行业）
- [ ] 每周投 10-15 家，记录反馈，迭代简历

### 第 4 周 | 模拟面试 + 查漏补缺

- [ ] 找朋友 / AI 模拟面试（用 ChatGPT 模拟面试官提问）
- [ ] 复盘被拒的原因，调整策略
- [ ] 如果反馈是 Python 不够 → 集中补 Python
- [ ] 如果反馈是缺少生产经验 → 强调你的工程背景

---

## 每周时间安排参考（在职模式）

| 时间段       | 内容              | 时长         |
| --------- | --------------- | ---------- |
| 周一 ~ 周四晚上 | 看文档 + 写代码（核心学习） | 每晚 1.5-2h  |
| 周五晚上      | 休息（别崩太紧）        | —          |
| 周六上午      | 集中 coding（攻克难点） | 3-4h       |
| 周六下午      | 自由 / 社交         | —          |
| 周日上午      | 本周复盘 + 整理笔记     | 2h         |
| 周日下午      | 推进项目            | 2-3h       |
| **合计**    |                 | **~15h/周** |

---

## 三个核心项目概览

| 项目        | 技术栈                           | 简历亮点                           |
| --------- | ----------------------------- | ------------------------------ |
| AI 聊天助手   | Next.js + AI SDK + OpenAI     | 流式对话、多模型切换、角色系统                |
| 知识库问答     | LangChain.js + Pinecone + RAG | 企业文档智能检索、来源引用、PDF 解析           |
| 多工具 Agent | Function Calling + 搜索 + 代码执行  | Agent 自主决策、工具编排、thinking trace |

---

## 不建议做的事（节省精力）

- **不要学 PyTorch 底层**：你是做应用，不是训模型。知道怎么调 API 就行
- **不要深入数学**：线性代数、微积分先放一边，等入职后有需要再补
- **不要碰 Hadoop/Spark**：那是数据工程师的路，跟你没关系
- **不要花时间在 Midjourney/Stable Diffusion**：那是视觉方向，偏离主线
- **不要报几千块的培训班**：所有资源网上免费，文档 + GitHub + ChatGPT 就够了

---

## 工具清单速查

| 类别       | 工具                           | 优先级 |
| -------- | ---------------------------- | --- |
| 模型 API   | OpenAI / Anthropic / 通义千问    | 必学  |
| TS AI 框架 | Vercel AI SDK / LangChain.js | 必学  |
| 向量数据库    | Pinecone / Chroma            | 必学  |
| 前端框架     | Next.js（全栈）                  | 必学  |
| Python   | 基础语法 + Pandas + openai 库     | 必学  |
| 可观测      | Langfuse                     | 建议  |
| 数据库      | PostgreSQL + pgvector        | 建议  |
| 部署       | Vercel + Supabase            | 建议  |

---

*路线图版本：v1.0 | 制定日期：2026-07-08 | 目标完成日期：2027-01-08*
