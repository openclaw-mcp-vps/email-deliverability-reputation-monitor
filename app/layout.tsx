import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Email Reputation Monitor — Track Sender Scores Across Gmail, Outlook & Yahoo',
  description: 'Monitor your email sender reputation across Gmail Postmaster Tools, Microsoft SNDS, and Yahoo Sender Hub. Get instant alerts when scores drop with actionable fixes.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="456aff74-b224-4bc6-b375-365f5f15cd32"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
