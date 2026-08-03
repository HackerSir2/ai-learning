# 学习日志

> 从 Cocos Creator 转 AI 应用开发，在职 6 个月。记录每一步。

---

## 2026-07-10 | 第1周完成 ✅

**完成任务：**
- 安装 Ollama + 下载 qwen2.5 本地模型（免费不限量）
- 跑通第一个 AI API 调用：非流式 → 流式输出（打字机效果）
- 深入理解 `messages` 数组机制——模型无状态，history 数组 = 唯一"记忆"
- 三个核心实验：
  - System Prompt 角色扮演（同一问题、三种人格）
  - Temperature 随机性（0/0.7/1.5 对比）
  - 强制 JSON 输出（结构化数据提取）
- 演示多轮对话历史（`chat-history-demo.ts`）

**掌握的核心概念：**
- Chat API 的四个 role：`system` / `user` / `assistant` / `tool`
- 流式输出：reader → decoder → buffer 拆包 → 逐字打印
- `temperature = 0` 确定性，`0.7` 平衡，`>1.0` 放飞

**代码文件：**
- `hello-ai.ts`：第一个 AI 调用（流式）
- `week1-experiments.ts`：角色扮演/temperature/JSON
- `chat-history-demo.ts`：对话历史 demo

**工具链：**
- 运行环境：Node.js + tsx
- 本地模型：Ollama + qwen2.5
- 代码仓库：GitHub → https://github.com/HackerSir2/ai-learning

**学习时间：** 约 5 小时（两个晚上 + 一个下午）

---

## 2026-07-31 | 第2周完成 ✅

**完成任务：**
- 跑通 `week2-prompt-engineering.ts` 全部 5 个实验
- Few-shot：仅用例子就让模型模仿输出格式（客服分类 / 代码注释）
- Chain-of-Thought：让模型"一步步想"，看推理过程
- Zero-shot CoT：不加例子、只加"请一步步思考"也能提升推理聚焦度
- 结构化 Few-shot：情感分析器（例子 + JSON 输出）—— 未来工程核心模式
- Prompt 模板函数：把 prompt 封装成可复用函数（工程化第一步）

**踩到的真坑（重点）：**
- 实验4 模型把 JSON 包在 ```` ```json ```` 代码块里还附赠解释文字 → `JSON.parse` 直接挂
- 修复：① prompt 明令"只输出 JSON、不要代码块、不要解释"；② 代码加 `extractJson()` 用正则提取第一个 `{...}` 块兜底
- 实验4 示例里有个少引号的 typo（`评论":"...`），已修正

**核心收获：**
- Few-shot 比 system prompt 更轻量地控制输出
- CoT 的价值在复杂/多步推理题上才明显（简单题模型本来就答对）
- 结构化输出必须做"提取 + 兜底"，不能裸 `JSON.parse`
- qwen2.5 本身偏推理，但明确引导 CoT 仍让输出更聚焦、更果断

**代码文件：** `week2-prompt-engineering.ts`（含 `extractJson` 修复）

**学习时间：** 约 2 小时（一个晚上）

---

## 2026-08-03 | 第3周：基础 + 进阶功能全部跑通 ✅

**完成任务：**
- 跑通终端版 `week3-ai-sdk-basics.ts`：用 AI SDK 的 `streamText` 调本地 qwen2.5，逐字流式输出
- 跑通网页版 `week3-chat-app/`：在浏览器里实现 ChatGPT 式对话界面
- 修复 AI SDK v5+ 破坏性变更：`system` 不能再放在 `messages` 数组里，必须移到 `streamText` 顶层参数
- 实现三个进阶功能：
  1. **角色切换**：页面上方下拉框切换“通用/程序员/诗人”，通过 `body: { system }` 动态传给服务端
  2. **停止生成**：生成过程中按钮变成“停止”，调用 `useChat` 返回的 `stop()` 取消流式请求
  3. **localStorage 持久化**：刷新页面或重开浏览器，历史对话自动恢复

**踩到的真坑（重点）：**
- AI SDK v7 的 API 和网上 v4 教程不同：`messages` 数组里写 `{role:'system',...}` 会抛 `InvalidPromptError`
- 修复：服务端用 `convertToCoreMessages(messages)`，system 单独作为顶层参数
- `useChat` 的 `body` 字段会把自定义字段一起 POST 给 `/api/chat`，服务端从 `req.json()` 里解构即可

**核心收获：**
- Vercel AI SDK 是把“fetch + reader + buffer + 状态管理”做了工程化封装
- `useChat` 一个 hook 能省 80% 的胶水代码，但要熟悉 v5+ 的新参数（`status` 替代 `isLoading`、`body` 传额外字段）
- 产品级 AI 聊天应用 = SDK 封装 + 自己的业务逻辑（角色、停止、持久化）

**代码文件：**
- `week3-ai-sdk-basics.ts`
- `week3-chat-app/app/api/chat/route.ts`
- `week3-chat-app/app/page.tsx`

**下一步：**
- 第3周毕业，准备进入第4周：AI 聊天助手项目实战（例如基于角色的知识库问答）

---

<details>
<summary>📅 日志规范</summary>

- 每天学完后记录：学了什么、理解了什么、卡在哪里、产出什么代码
- 每周日做周总结
- 每月底做月复盘（对路线图进度）

</details>
