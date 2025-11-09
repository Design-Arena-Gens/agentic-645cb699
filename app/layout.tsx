import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OpenAI - Building Safe AGI for Humanity',
  description: 'OpenAI is an AI research and deployment company dedicated to ensuring artificial general intelligence benefits all of humanity.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
