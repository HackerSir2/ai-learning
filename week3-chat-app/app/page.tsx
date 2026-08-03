'use client'

import { useChat, Message } from 'ai/react'
import { useEffect, useState } from 'react'

// ============================================================
// 第3周进阶：角色切换 + 停止生成 + localStorage 持久化
// ============================================================

// 预置三种 system prompt（角色）
const ROLES = [
  {
    key: 'default',
    label: '🤖 通用助手',
    prompt: '你是一个 helpful 的中文助手，回答简洁、控制在两句话以内。',
  },
  {
    key: 'coder',
    label: '👨‍💻 程序员',
    prompt: '你是一个资深全栈工程师，用 TypeScript 思维回答，必要时给出代码片段。',
  },
  {
    key: 'poet',
    label: '🎨 诗人',
    prompt: '你是一个诗人，回答优美、有文学性，但不要过度修辞。',
  },
]

const STORAGE_KEY = 'ai-chat-messages-v1'

export default function Chat() {
  // 1. 角色切换状态
  const [roleKey, setRoleKey] = useState('default')
  const currentRole = ROLES.find((r) => r.key === roleKey)!

  // 2. localStorage 持久化：先加载历史消息
  const [loaded, setLoaded] = useState(false)
  const [initialMessages, setInitialMessages] = useState<Message[]>([])

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setInitialMessages(parsed)
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    setLoaded(true)
  }, [])

  // 3. useChat：自动维护 messages、发请求、流式渲染
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    stop,
    status,
    setMessages,
  } = useChat({
    api: '/api/chat',
    body: { system: currentRole.prompt }, // 每次发送会把 system 带上
    initialMessages,
  })

  const isLoading = status === 'submitted' || status === 'streaming'

  // 4. localStorage 持久化：每次 messages 变化就存
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    }
  }, [messages, loaded])

  // 5. 清空对话
  const handleClear = () => {
    setMessages([])
    localStorage.removeItem(STORAGE_KEY)
  }

  if (!loaded) {
    return (
      <main style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
        加载历史消息中...
      </main>
    )
  }

  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
      <h1>💬 AI 聊天助手（本地 qwen2.5）</h1>

      {/* 角色切换 */}
      <div style={{ marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
        <label style={{ fontSize: 14, color: '#aaa' }}>当前角色：</label>
        <select
          value={roleKey}
          onChange={(e) => setRoleKey(e.target.value)}
          style={{
            padding: '8px 12px',
            borderRadius: 8,
            border: '1px solid #333',
            background: '#1a1d27',
            color: '#fff',
            fontSize: 14,
          }}
        >
          {ROLES.map((r) => (
            <option key={r.key} value={r.key}>
              {r.label}
            </option>
          ))}
        </select>

        <button
          onClick={handleClear}
          style={{
            marginLeft: 'auto',
            padding: '8px 14px',
            borderRadius: 8,
            border: '1px solid #555',
            background: 'transparent',
            color: '#aaa',
            cursor: 'pointer',
            fontSize: 14,
          }}
        >
          清空对话
        </button>
      </div>

      {/* 消息列表 */}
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

      {/* 输入区：发送 / 停止 */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="说点什么..."
          disabled={isLoading}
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
        {isLoading ? (
          <button
            type="button"
            onClick={stop}
            style={{
              padding: '12px 20px',
              borderRadius: 8,
              border: 'none',
              background: '#c53030',
              color: '#fff',
              cursor: 'pointer',
              fontSize: 15,
            }}
          >
            停止
          </button>
        ) : (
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
        )}
      </form>

      <p style={{ marginTop: 8, fontSize: 12, color: '#666' }}>
        状态：{status} · 消息数：{messages.length}
      </p>
    </main>
  )
}
