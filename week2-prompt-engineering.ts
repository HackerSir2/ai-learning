// ============================================================
// 第2周：Prompt 工程实验
// 主题：Few-shot Learning + Chain-of-Thought
// 核心：给模型几个例子 → 模型模仿你的格式和风格
//       让模型"一步步想" → 复杂推理准确率翻倍
// 运行：npx tsx week2-prompt-engineering.ts
// ============================================================

const OLLAMA_URL_WEEK2 = 'http://localhost:11434/api/chat'
const MODEL = 'qwen2.5'

async function chat(messages: Array<{ role: string; content: string }>, stream = false) {
  const response = await fetch(OLLAMA_URL_WEEK2, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, messages, stream }),
  })

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${await response.text()}`)
  }

  if (!stream) {
    const data = await response.json()
    return data.message.content
  }

  // 流式输出
  const reader = response.body!.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  process.stdout.write('')
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop()!
    for (const line of lines) {
      if (!line.trim()) continue
      try {
        const chunk = JSON.parse(line)
        if (chunk.message?.content) {
          process.stdout.write(chunk.message.content)
        }
      } catch { /* skip */ }
    }
  }
  console.log()
  return ''
}

// ============================================================
// 实验1：Few-shot Prompting（少样本提示）
// 核心：给模型 2-3 个输入 → 输出的例子，它就会模仿
// 不动 system prompt，不动 temperature，仅靠例子就能控制输出
// ============================================================
async function experiment1_FewShot() {
  console.log('\n========== 实验1：Few-shot 提示 ==========')
  console.log('目标：不修改 system prompt，仅靠例子就能让模型格式化输出\n')

  // 场景：让 AI 帮我们分类用户反馈
  const fewShotPrompt = `
你是客服系统的分类助手。根据用户消息，判断是"投诉"、"咨询"还是"建议"。

示例：
  "你们发货太慢了，等了三天" → 投诉
  "这个功能怎么用的？" → 咨询
  "希望增加夜间模式" → 建议
  "退款已经一周了还没到" → 投诉

现在判断这条消息的类型：
"我想问一下会员积分怎么兑换的"
`

  console.log('📝 Prompt（含 4 个例子）：')
  console.log(fewShotPrompt)

  const result = await chat([
    { role: 'user', content: fewShotPrompt },
  ])

  console.log(`\n🤖 模型输出：${result}`)
  console.log('💡 关键：模型看到了 4 个"输入 → 输出"的例子')
  console.log('         就会自动模仿这个格式来回答新问题\n')
}

// ============================================================
// 实验1B：Zero-shot vs Few-shot 对比
// 看有无例子对输出质量的区别
// ============================================================
async function experiment1B_ZeroVsFew() {
  console.log('========== 实验1B：零样本 vs 少样本对比 ==========\n')

  const task = '给下面的代码写一句中文注释：const users = data.filter(u => u.age > 18).map(u => u.name)'

  // 零样本（不给例子）
  const zeroShot = await chat([
    { role: 'user', content: task },
  ])
  console.log(`❌ 零样本（无例子）：${zeroShot}`)

  // 少样本（给 2 个例子）
  const fewShot = await chat([
    {
      role: 'user', content: `
给下面的代码写一句中文注释。

示例：
  arr.sort((a, b) => a - b) → 将数组按升序排列
  const result = nums.filter(n => n % 2 === 0) → 筛选出所有偶数

现在给这行代码写注释：
const users = data.filter(u => u.age > 18).map(u => u.name)
`,
    },
  ])
  console.log(`✅ 少样本（2个例子）：${fewShot}`)
  console.log('💡 对比：有例子的输出通常更精简、格式更工整\n')
}

// ============================================================
// 实验2：Chain-of-Thought（思维链）
// 核心：让模型"一步步想"，而不是直接给答案
// 类比：考试时让你写解题过程，写了对一半，直接写错全扣
// ============================================================
async function experiment2_CoT() {
  console.log('========== 实验2：Chain-of-Thought 思维链 ==========')
  console.log('目标：对比"直接回答"和"一步步推理"对准确率的影响\n')

  const trickyQuestion = '会议室里原有 4 个人，5 分钟后进来 2 个人，又过了 3 分钟走了 1 个人，现在有几个人？'

  // 方式A：直接回答
  console.log('❌ 方式A：直接回答')
  const directAnswer = await chat([
    { role: 'user', content: trickyQuestion },
  ])
  console.log(`   结果：${directAnswer}\n`)

  // 方式B：思维链（让模型一步步想）
  console.log('✅ 方式B：Chain-of-Thought')
  const cotAnswer = await chat([
    {
      role: 'user', content: `
${trickyQuestion}

请一步一步推理，写出你的计算过程，最后给出答案。
`,
    },
  ])
  console.log(`   结果：${cotAnswer}`)
  console.log('💡 关键：CoT 让模型"写出推理过程" → 减少了跳步导致的计算错误\n')
}

// ============================================================
// 实验3：Zero-shot CoT（零样本思维链）
// 这是最实用的技巧——不写例子，只加一句"Let's think step by step"
// 就能大幅提升复杂问题的准确率
// ============================================================
async function experiment3_ZeroShotCoT() {
  console.log('========== 实验3：Zero-shot CoT（零样本思维链）==========')
  console.log('秘密武器：啥例子都不给，只在问题末尾加一句"请一步步思考"\n')

  const hardQuestion = '小明有 15 个苹果，给了小红 3 个，又从小绿那拿了 5 个，最后把一半分给了小蓝。小明还剩几个苹果？'

  // 不加 CoT
  const noCoT = await chat([
    { role: 'user', content: hardQuestion },
  ])
  console.log(`❌ 不加 CoT：${noCoT}`)

  // 加一句魔法
  const withCoT = await chat([
    {
      role: 'user', content: `${hardQuestion}\n\n请一步步思考，逐步写出你的推理过程。`,
    },
  ])
  console.log(`✅ 加了"请一步步思考"：${withCoT}`)
  console.log('💡 就这一句话，准确率能提升 20-50%。面试必问。\n')
}

// ============================================================
// 实验4：结构化 Few-shot（工程实战）
// 场景：你有一个用户列表，想让 AI 帮你做情感分析
// 坑：模型常把 JSON 包在 ```json 代码块里、还附赠一堆解释文字
//     导致 JSON.parse 直接挂。工程里必须做"提取 + 兜底"
// ============================================================
function extractJson(text: string): any {
  // 1) 去掉 markdown 代码块包裹（```json ... ```）
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  const raw = fenced ? fenced[1] : text
  // 2) 截取第一个 { 到最后一个 }，丢掉前后废话
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start === -1 || end === -1) throw new Error('未找到 JSON 内容')
  return JSON.parse(raw.slice(start, end + 1))
}

async function experiment4_StructuredFewShot() {
  console.log('========== 实验4：结构化 Few-shot（工程实战·修复版）==========')
  console.log('场景：情感分析器——判断用户评论是正面/负面/中性\n')

  const analyzePrompt = `
分析以下用户评论的情感倾向，只输出一个 JSON 对象，不要任何解释、不要 markdown 代码块。
格式：{"sentiment":"正面/负面/中性", "confidence": 0.0~1.0}

示例：
  评论："超好用，强烈推荐" → {"sentiment":"正面", "confidence":0.95}
  评论："还行吧，一般般" → {"sentiment":"中性", "confidence":0.60}
  评论："等了一个小时还没发货，差评" → {"sentiment":"负面", "confidence":0.90}

现在分析这条评论：
"东西不错但物流太慢了，勉强接受"
`

  const result = await chat([
    { role: 'user', content: analyzePrompt },
  ])

  console.log(`🤖 模型原始输出：${result}`)
  try {
    const parsed = extractJson(result)
    console.log(`✅ 解析成功：${JSON.stringify(parsed)}`)
    console.log(`   情感：${parsed.sentiment}，置信度：${parsed.confidence}`)
  } catch {
    console.log('   ⚠️ 仍然解析失败，检查 prompt 约束或换更强模型')
  }
  console.log('💡 这种"例子 + JSON 输出"的模式是你未来 80% 工作的样子\n')
}

// ============================================================
// 实验5（加分题）：自定义 prompt 模板函数
// 把 prompt 打包成可复用的函数，这是写工程代码的第一步
// ============================================================
async function experiment5_PromptTemplate() {
  console.log('========== 实验5：Prompt 模板函数（加分题）==========')
  console.log('让 prompt 可配置、可复用——这是工程化的第一步\n')

  // 模板函数
  function createTranslationPrompt(text: string, style: 'formal' | 'casual' | 'funny') {
    const styleMap = {
      formal: '用正式、专业的语气翻译',
      casual: '用日常口语翻译',
      funny: '用搞笑、幽默的语气翻译',
    }
    return `请将以下文本翻译成英文。${styleMap[style]}

示例：
  文本："今天天气真好" → 口语："Nice weather today, huh?"
  文本：今天天气真好" → 正式："The weather is pleasant today."
  文本："今天天气真好" → 搞笑："Today's weather is so good, even my umbrella is smiling!"

现在翻译这条：
文本："${text}" → ${styleMap[style]}：`
  }

  const text = '我明天要早起赶飞机'

  for (const style of ['casual', 'formal', 'funny'] as const) {
    const prompt = createTranslationPrompt(text, style)
    const result = await chat([{ role: 'user', content: prompt }])
    console.log(`  ${style.padEnd(6)}：${result}`)
  }
  console.log('\n💡 模板函数 = 你在游戏里写的"道具生成器"——输入参数不同，输出不同\n')
}

// ============================================================
// 主程序
// ============================================================
async function main() {
  console.log('🧪 第2周实验：Prompt 工程')
  console.log('核心技能：Few-shot + Chain-of-Thought + 结构化输出\n')

  try {
    await experiment1_FewShot()
    await experiment1B_ZeroVsFew()
    await experiment2_CoT()
    await experiment3_ZeroShotCoT()
    await experiment4_StructuredFewShot()
    await experiment5_PromptTemplate()
  } catch (err) {
    console.error('❌ 运行出错:', err)
    console.log('\n提示：确保 Ollama 在后台运行（ollama run qwen2.5）')
    return
  }

  console.log('\n🎉 第2周完成！核心收获：')
  console.log('   1. Few-shot：给例子 → 模型模仿格式')
  console.log('   2. CoT：   让模型一步步想 → 准确率翻倍')
  console.log('   3. 结构化： prompt + JSON 输出 → 工程化基石')
  console.log('   4. 模板化： 函数封装 prompt → 可复用')
  console.log('\n📌 下一步：第3周 Vercel AI SDK — 从终端走向网页')
}

main().catch(console.error)
