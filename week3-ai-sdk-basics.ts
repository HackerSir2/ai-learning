// week3-ai-sdk-basics.ts
// 第3周第1步：用 Vercel AI SDK 调用本地 Ollama（终端版，先不碰网页）
//
// 安装依赖（公司网一般能装）：
//   npm install ai @ai-sdk/openai
//
// 运行：
//   npx tsx week3-ai-sdk-basics.ts
//
// 前置：Ollama 在后台跑着（ollama run qwen2.5）
//
// 这个文件的目的：让你先认识 Vercel AI SDK 的 API 形态，
// 它跟前两周你手写的 fetch 调用是同一件事，只是被封装得更优雅。

import { createOpenAI } from '@ai-sdk/openai'
import { streamText } from 'ai'

// 把 Ollama 当成一个 OpenAI 兼容的 provider。
// Ollama 自带 OpenAI 兼容接口，地址是 http://localhost:11434/v1
const ollama = createOpenAI({
  baseURL: 'http://localhost:11434/v1',
  // Ollama 不需要真实 key，但 provider 要求填一个非空字符串
  apiKey: 'ollama',
})

async function main() {
  console.log('🤖 用 Vercel AI SDK 调用本地 qwen2.5（流式）...\n')

  // streamText 就是你前两周手写的 "fetch + 流式读取" 的封装
  // Vercel AI SDK v5+ 破坏性变更：
  //   `system` 不能再写在 messages 数组里，必须挪到顶层 system 参数
  //   （v4 及以下写在 messages 里照样能跑）
  const result = streamText({
    model: ollama('qwen2.5'),
    system: '你是一个简洁的中文助手，用一句话回答。',  // ← 顶层，不再在 messages 里
    messages: [
      { role: 'user', content: '什么是 Vercel AI SDK？它帮我解决了什么？' },
    ],
  })

  // result.textStream 是一个异步可迭代对象，逐块吐字（和之前流式体验一样）
  for await (const delta of result.textStream) {
    process.stdout.write(delta)
  }
  console.log('\n\n✅ AI SDK 基础调用完成')

  // 额外：等你跑通后，可以解开下面这段，看看 SDK 还能直接给"完整文本"
  const full = await result.text
  console.log('\n【完整文本版本】\n' + full)
}

main().catch(console.error)
