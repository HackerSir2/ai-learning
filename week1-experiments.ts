// week1-experiments.ts —— 第1周剩余三个实验
// 用法：npx tsx week1-experiments.ts

const OLLAMA_URL = 'http://localhost:11434/api/chat'

async function chat(messages: any[], options: Record<string, any> = {}) {
  const response = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'qwen2.5',
      messages,
      stream: false,
      ...options,
    }),
  })
  const data = await response.json()
  return data.message.content
}

// ============================================
// 实验1：system prompt 角色扮演
// 同一个问题，换不同 system prompt，看输出差异
// ============================================
async function experiment1() {
  console.log('\n========== 实验1：System Prompt 角色扮演 ==========\n')

  const question = '什么是闭包？'

  const systemPrompts = [
    '你是一个幼儿园老师，用最简单的话解释。',
    '你是一个严格的面试官，用专业术语回答。',
    '你是一个相声演员，用搞笑的方式解释。',
    '你是一个数学家，用严谨的的方式解释',
  ]

  for (const sys of systemPrompts) {
    console.log(`\n--- System: ${sys} ---`)
    const reply = await chat([
      { role: 'system', content: sys },
      { role: 'user', content: question },
    ])
    console.log(reply)
  }
}

// ============================================
// 实验2：temperature 参数
// 同一个问题，不同 temperature，看随机性差异
// temperature: 0 = 每次回答一样（死板）
// temperature: 1.5 = 每次回答都不一样（放飞）
// ============================================
async function experiment2() {
  console.log('\n\n========== 实验2：Temperature 随机性 ==========\n')

  const messages = [
    { role: 'user', content: '写一首关于夏天的诗' },
  ]

  for (const temp of [0, 0.7, 1.5]) {
    console.log(`\n--- temperature = ${temp} ---`)
    // 同一个 temperature 跑 3 次，看是否一样
    for (let i = 0; i < 3; i++) {
      const reply = await chat(messages, { temperature: temp })
      console.log(`  第${i + 1}次: ${reply}`)
    }
  }
}

// ============================================
// 实验3：强制输出 JSON
// 让模型返回结构化数据，这是做 Agent 的基础
// ============================================
async function experiment3() {
  console.log('\n\n========== 实验3：强制输出 JSON ==========\n')

  const messages = [
    {
      role: 'system',
      content: '你是一个数据提取器。用户给你一段文字，你提取成 JSON 格式返回。只返回 JSON，不要任何其他内容。格式：{"name":"姓名","age":年龄,"city":"城市"}',
    },
    {
      role: 'user',
      content: '张三今年28岁，住在广州，是一名程序员。',
    },
  ]

  const reply = await chat(messages, { temperature: 0 })

  console.log('模型原始输出：')
  console.log(reply)

  console.log('\n解析成对象：')
  try {
    const parsed = JSON.parse(reply)
    console.log(parsed)
    console.log(`\n✅ 成功！name=${parsed.name}, age=${parsed.age}, city=${parsed.city}`)
  } catch {
    console.log('❌ 模型没返回纯 JSON，可能带了 markdown 标记')
    // 实际开发中用正则提取 JSON 部分
    const match = reply.match(/\{[\s\S]*\}/)
    if (match) {
      console.log('正则提取后：', JSON.parse(match[0]))
    }
  }
}

// 依次跑三个实验
async function main() {
  console.log('🧪 第1周实验开始...\n')
  // await experiment1()
  await experiment2()
  // await experiment3()
  console.log('\n\n🎉 第1周全部完成！明天进入第2周：Prompt 工程')
}

main().catch(console.error)
