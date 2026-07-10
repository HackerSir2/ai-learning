// hello-ai.ts —— 流式输出版（简化干净版）
async function chat() {
    const response = await fetch('http://localhost:11434/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            model: 'qwen2.5',
            messages: [
                { role: 'system', content: '你是一个有帮助的助手，用中文回答。' },
                { role: 'user', content: '请用一句话介绍AI应用开发是什么' }
            ],
            stream: true,
        }),
    })

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${await response.text()}`)
    }

    const reader = response.body!.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    console.log('\n🤖 AI回复（逐字输出）：')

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
            } catch { /* 跳过解析失败的 */ }
        }
    }

    console.log('\n\n✅ 流式输出完成！')
}

chat().catch(console.error)
