# AI 应用开发学习仓库

从 Cocos Creator 游戏开发转行 AI 应用开发的在学项目。基于 TypeScript 技术栈，使用本地 Ollama（qwen2.5）模型做练习，不花一分钱。

## 环境

- 运行：Node.js + `tsx`（如 `npx tsx hello-ai.ts`）
- 本地模型：`ollama run qwen2.5`
- 调用地址：`http://localhost:11434/api/chat`

## 文件说明

| 文件 | 内容 |
|---|---|
| `hello-ai.ts` | 第一个 AI 调用，流式输出（打字机效果） |
| `week1-experiments.ts` | 第1周实验：System Prompt 角色扮演 / Temperature / 强制 JSON 输出 |
| `chat-history-demo.ts` | 演示 `messages` 数组（对话历史）如何充当模型"记忆" |
| `week2-prompt-engineering.ts` | 第2周实验：Few-shot / Chain-of-Thought / 结构化输出 / Prompt 模板 |
| `week3-ai-sdk-basics.ts` | 第3周入门：用 Vercel AI SDK 在终端调 Ollama（不装网页依赖） |
| `week3-chat-app/` | 第3周实战：Next.js + AI SDK 的完整流式聊天网页应用 |
| `AI应用开发-6个月学习路线图.md` | 在职转行 6 个月学习计划 |
| `LEARNING_LOG.md` | 学习进度日志（按天记录，月底复盘） |

## 学习进度

- [x] 第1周：大模型基础、Prompt 基础、流式调用、对话历史
- [x] 第2周：Prompt 工程（few-shot / chain-of-thought / 结构化输出 / 模板函数）
- [x] 第3周：Vercel AI SDK（脚手架 + 实验已就绪，待跑） ← 当前进度
- [ ] 第4周：AI 聊天助手项目
- [ ] 第2月：RAG 知识库问答
- [ ] 第3月：Agent 多工具智能体

> 学习路线参考《AI应用开发-6个月学习路线图.md》。
