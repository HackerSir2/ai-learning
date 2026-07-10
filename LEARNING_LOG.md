# 学习日志

> 从 Cocos Creator 转 AI 应用开发，在职 6 个月。记录每一步。

---

## 2026-07-10 | 第1周完成 ✅

**完成任务：**
- 安装 Ollama + 下载 qwen2.5 本地模型（免费不限量）
- 跑通第一个 AI API 调用：非流式 → 流式输出（打字机效果）
- 深入理解 `messages` 数组机制——模型无状态，history 数组 = 唯一"记忆"
- 三个核心实验：
  - System Prompt 角色扮演（同一问题、三种人格）
  - Temperature 随机性（0/0.7/1.5 对比）
  - 强制 JSON 输出（结构化数据提取）
- 演示多轮对话历史（`chat-history-demo.ts`）

**掌握的核心概念：**
- Chat API 的四个 role：`system` / `user` / `assistant` / `tool`
- 流式输出：reader → decoder → buffer 拆包 → 逐字打印
- `temperature = 0` 确定性，`0.7` 平衡，`>1.0` 放飞

**代码文件：**
- `hello-ai.ts`：第一个 AI 调用（流式）
- `week1-experiments.ts`：角色扮演/temperature/JSON
- `chat-history-demo.ts`：对话历史 demo

**工具链：**
- 运行环境：Node.js + tsx
- 本地模型：Ollama + qwen2.5
- 代码仓库：GitHub → https://github.com/HackerSir2/ai-learning

**学习时间：** 约 5 小时（两个晚上 + 一个下午）

---

<details>
<summary>📅 日志规范</summary>

- 每天学完后记录：学了什么、理解了什么、卡在哪里、产出什么代码
- 每周日做周总结
- 每月底做月复盘（对路线图进度）

</details>
