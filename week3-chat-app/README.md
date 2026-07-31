# 第3周：Vercel AI SDK 聊天应用

本地 Ollama (qwen2.5) + Next.js 14 + Vercel AI SDK v4 的流式聊天 demo。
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

## 代码拆解（两处核心）

### 服务端：app/api/chat/route.ts
- 用 `createOpenAI` 把 Ollama 包装成 OpenAI 兼容 provider
- `streamText(...)` 调模型，`toDataStreamResponse()` 把流式结果交给前端
- 这里做"中转"，隐藏了本地模型地址，生产环境也该这么干

### 客户端：app/page.tsx
- `useChat()` 一个 hook 接管了：对话历史、发请求、流式渲染、输入框
- 你几乎不用手写 fetch / reader / buffer，SDK 全包了
- 这正是第1周你手搓的流式逻辑，被 SDK 工程化封装后的样子

## 排错

- 如果 `useChat` 导入报错：确认 `ai` 版本 >= 4（本项目锁 v4）
- 如果连不上 Ollama：确认 `ollama run qwen2.5` 已执行，且 `http://localhost:11434` 能访问
- 想换模型：把 `qwen2.5` 改成你 `ollama list` 里有的模型名即可

## 进阶（学完基础再试）
- 加 system prompt 切换（角色扮演）
- 加"停止生成"按钮（`useChat` 返回的 `stop`）
- 把消息持久化到 localStorage
