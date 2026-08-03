import { createOpenAI } from '@ai-sdk/openai'
import { convertToCoreMessages, streamText } from 'ai'

// Vercel AI SDK 在 Next.js 里通过 Route Handler 做服务端中转
// 这样你的 Ollama key / 内网地址不会暴露到浏览器
export const maxDuration = 30

const ollama = createOpenAI({
  baseURL: 'http://localhost:11434/v1',
  apiKey: 'ollama',
})

export async function POST(req: Request) {
  // 前端 useChat 会把 messages + body 里的额外字段一起发过来
  const { messages, system } = await req.json()

  const result = streamText({
    model: ollama('qwen2.5'),
    system, // 从客户端传过来：用户切换角色时这里会变
    messages: convertToCoreMessages(messages),
  })

  // 把流式结果转成 AI SDK 的数据流协议，前端 useChat 能直接消费
  return result.toDataStreamResponse()
}
