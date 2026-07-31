import './globals.css'

export const metadata = {
  title: 'AI 聊天助手',
  description: '第3周：Vercel AI SDK 流式聊天',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  )
}
