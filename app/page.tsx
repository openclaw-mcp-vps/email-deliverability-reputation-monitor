export default function Page() {
  const faqs = [
    {
      q: 'Which email providers do you monitor?',
      a: 'We track your sender reputation on Gmail (Postmaster Tools), Microsoft Outlook (SNDS), and Yahoo Sender Hub — the three providers that handle over 85% of consumer inboxes.'
    },
    {
      q: 'How quickly will I be alerted when my score drops?',
      a: 'Reputation checks run every hour. If your score drops below your configured threshold, you receive an email and/or webhook alert within minutes so you can act before deliverability suffers.'
    },
    {
      q: 'What actionable fixes do you provide?',
      a: 'Each alert includes a diagnosis — spike in spam complaints, authentication failures, sudden volume changes — along with a prioritized checklist to restore your reputation fast.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Email Deliverability
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Monitor Your Email Sender Reputation<br />
          <span className="text-[#58a6ff]">Before It Kills Your Deliverability</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Track sender reputation scores across Gmail, Outlook, and Yahoo in one dashboard.
          Get instant alerts with actionable fixes when scores drop — built for SaaS companies
          and email marketers who can&apos;t afford to land in spam.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block px-8 py-4 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-lg hover:bg-[#79b8ff] transition-colors"
        >
          Start Monitoring — $15/mo
        </a>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { label: 'Providers Tracked', value: 'Gmail · Outlook · Yahoo' },
            { label: 'Check Frequency', value: 'Every Hour' },
            { label: 'Alert Channels', value: 'Email + Webhook' }
          ].map((stat) => (
            <div key={stat.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-xs text-[#8b949e] uppercase tracking-wider mb-1">{stat.label}</div>
              <div className="text-white font-semibold">{stat.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8">
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-bold text-white">$15</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-[#8b949e] mb-6">Everything you need to protect your sender reputation.</p>
          <ul className="space-y-3 mb-8">
            {[
              'Gmail, Outlook & Yahoo reputation tracking',
              'Hourly automated reputation checks',
              'Instant email + webhook alerts',
              'Actionable fix checklists per alert',
              'Historical score charts & trends',
              'Up to 5 sending domains'
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-0.5">&#10003;</span>
                <span className="text-[#c9d1d9]">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full text-center px-6 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} Email Reputation Monitor. All rights reserved.
      </footer>
    </main>
  )
}
