'use client'

// useChat 是 Vercel AI SDK 最常用、也是最好用的 hook
// 它自动帮你做：维护 messages、发请求、处理流式响应、管理输入框状态
import { useChat } from 'ai/react'

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit } = useChat()

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
      <h1>💬 AI 聊天助手（本地 qwen2.5）</h1>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          minHeight: 320,
          marginBottom: 16,
        }}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            style={{ textAlign: m.role === 'user' ? 'right' : 'left' }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '8px 12px',
                borderRadius: 12,
                background: m.role === 'user' ? '#2b6cb0' : '#2d2d3a',
                maxWidth: '80%',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {m.content}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="说点什么..."
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 8,
            border: '1px solid #333',
            background: '#1a1d27',
            color: '#fff',
            fontSize: 15,
          }}
        />
        <button
          type="submit"
          style={{
            padding: '12px 20px',
            borderRadius: 8,
            border: 'none',
            background: '#2b6cb0',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 15,
          }}
        >
          发送
        </button>
      </form>
    </main>
  )
}
