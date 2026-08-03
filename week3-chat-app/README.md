# 第3周：Vercel AI SDK 聊天应用

本地 Ollama (qwen2.5) + Next.js 14 + Vercel AI SDK 的流式聊天 demo。
这是你第一个"能跑在浏览器里"的 AI 应用，效果对标 ChatGPT 的打字机对话。

## 运行步骤

1. 确保 Ollama 在后台运行：
   ```bash
   ollama run qwen2.5
   ```

2. 安装依赖（首次较慢，耐心等）：
   ```bash
   npm install
   ```

3. 启动开发服务器：
   ```bash
   npm run dev
   ```

4. 打开 http://localhost:3000 ，开始聊天。

## 已实现功能

| 功能 | 对应代码 | 学到的点 |
|---|---|---|
| 流式对话 | `useChat()` + `route.ts` | SDK 自动处理流式渲染 |
| 角色切换（system prompt） | `page.tsx` 里的 `ROLES` + `body: { system }` | 服务端 `system` 动态化 |
| 停止生成 | `useChat()` 返回的 `stop` + `status` | 流式请求可以中途取消 |
| localStorage 持久化 | `useEffect` 读写 `localStorage` | 刷新/重开浏览器对话还在 |
| 清空对话 | `setMessages([])` | 手动控制 useChat 状态 |

## 代码拆解（两处核心）

### 服务端：app/api/chat/route.ts
- 用 `createOpenAI` 把 Ollama 包装成 OpenAI 兼容 provider
- `streamText(...)` 调模型，`toDataStreamResponse()` 把流式结果交给前端
- 这里做"中转"，隐藏了本地模型地址，生产环境也该这么干
- **注意**：AI SDK v5+ 要求 `system` 放在顶层，不能再写在 `messages` 数组里

### 客户端：app/page.tsx
- `useChat()` 一个 hook 接管了：对话历史、发请求、流式渲染、输入框
- `body: { system: currentRole.prompt }` 把当前角色传给服务端
- `stop()` + `status` 实现"停止生成"按钮
- `initialMessages` + `localStorage` 实现刷新不丢历史

## 排错

- 如果 `useChat` 导入报错：确认 `ai` 版本 >= 5
- 如果报 `System messages are not allowed in the prompt or messages field`：把 `system` 挪到 `streamText` 顶层参数
- 如果连不上 Ollama：确认 `ollama run qwen2.5` 已执行，且 `http://localhost:11434` 能访问
- 想换模型：把 `qwen2.5` 改成你 `ollama list` 里有的模型名即可
