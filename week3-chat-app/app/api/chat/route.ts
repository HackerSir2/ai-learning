import { createOpenAI } from '@ai-sdk/openai'
import { streamText } from 'ai'

// Vercel AI SDK 在 Next.js 里通过 Route Handler 做服务端中转
// 这样你的 Ollama key / 内网地址不会暴露到浏览器
export const maxDuration = 30

const ollama = createOpenAI({
  baseURL: 'http://localhost:11434/v1',
  apiKey: 'ollama',
})

export async function POST(req: Request) {
  // 前端 useChat 会自动把多轮 messages 数组发过来
  const { messages } = await req.json()

  const result = streamText({
    model: ollama('qwen2.5'),
    system: '你是一个简洁、helpful 的中文助手，回答控制在两句话以内。',
    messages,
  })

  // 把流式结果转成 AI SDK 的数据流协议，前端 useChat 能直接消费
  return result.toDataStreamResponse()
}
