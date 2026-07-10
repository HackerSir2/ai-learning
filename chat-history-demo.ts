// chat-history-demo.ts —— 演示 messages 数组为什么是数组
// 用法：npx tsx chat-history-demo.ts

async function call(model: string, messages: any[]) {
  const r = await fetch('http://localhost:11434/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages, stream: false }),
  })
  const data = await r.json()
  return data.message.content
}

async function demo() {
  // ==========================================
  // 对比1：不带历史（只发当前问题）
  // ==========================================
  console.log('========== 只发一条消息（无上下文） ==========')
  const reply1 = await call('qwen2.5', [
    { role: 'user', content: '能用苹果来比喻吗？' },
  ])
  console.log('模型回复：', reply1)
  console.log('→ 它不知道你在聊什么，只能瞎猜\n')

  // ==========================================
  // 对比2：带完整历史
  // ==========================================
  console.log('========== 带完整对话历史 ==========')

  const history = [
    { role: 'system', content: '你是幼儿园老师' },
    { role: 'user',   content: '什么是闭包？' },
    { role: 'assistant', content: '小朋友，闭包就像一个魔法盒子，里面放了小秘密，不管走到哪都能记住！' },
    { role: 'user',   content: '能用苹果来比喻吗？' },  // ← 当前问题
  ]

  const reply2 = await call('qwen2.5', history)
  console.log('模型回复：', reply2)
  console.log('→ 它知道之前聊过闭包，能接着那个话题比喻\n')

  // ==========================================
  // 模拟真实对话：手动维护 history 数组
  // ==========================================
  console.log('========== 模拟真实多轮对话 ==========')

  const chat: any[] = [
    { role: 'system', content: '用一句话回答，不要啰嗦。' },
  ]

  // 第1轮
  chat.push({ role: 'user', content: '广州的简称是什么？' })
  const a1 = await call('qwen2.5', chat)
  chat.push({ role: 'assistant', content: a1 })
  console.log('Q: 广州的简称是什么？')
  console.log('A:', a1)

  // 第2轮（追问，不需要重复问题）
  chat.push({ role: 'user', content: '那里有什么著名的塔？' })
  const a2 = await call('qwen2.5', chat)
  chat.push({ role: 'assistant', content: a2 })
  console.log('Q: 那里有什么著名的塔？')
  console.log('A:', a2)

  // 第3轮
  chat.push({ role: 'user', content: '它有多高？' })
  const a3 = await call('qwen2.5', chat)
  console.log('Q: 它有多高？')
  console.log('A:', a3)

  console.log(`\n三轮对话下来，history 数组从 1 条长到了 ${chat.length} 条`)
}

demo().catch(console.error)
