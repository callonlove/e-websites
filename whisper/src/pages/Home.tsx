import SEO from '@/components/SEO'
import Transcriber from '@/components/Transcriber'
import FAQ from '@/components/FAQ'

export default function Home() {
  return (
    <>
      <SEO
        title="Whisper Transcribe"
        description="Free browser-based audio & video transcription powered by Whisper AI. No uploads, no registration — your files never leave your device."
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50/60 to-white">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:py-28">
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Private Speech-to-Text<br />in Your Browser
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600">
            Convert audio &amp; video to text with AI — no uploads, no registration, completely free.
            Powered by OpenAI's Whisper model running locally in your browser.
          </p>
          <div className="mx-auto max-w-2xl">
            <Transcriber />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            {
              icon: (
                <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                </svg>
              ),
              title: '100% Private',
              desc: 'Your audio never leaves your device. All processing happens in-browser via WebAssembly.',
            },
            {
              icon: (
                <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                </svg>
              ),
              title: '99 Languages',
              desc: 'Whisper supports transcription in 99 languages including English, Chinese, Spanish, and more.',
            },
            {
              icon: (
                <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              ),
              title: 'No Sign-up',
              desc: 'Start transcribing instantly. No account, no API key, no credit card required.',
            },
          ].map((f, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-3 text-primary">{f.icon}</div>
              <h3 className="mb-1 font-semibold text-slate-900">{f.title}</h3>
              <p className="text-sm text-slate-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <FAQ />
      </section>

      {/* CTA */}
      <section className="bg-primary">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white">Ready to transcribe?</h2>
          <p className="mb-6 text-indigo-200">
            Upload any audio or video file and get accurate text in seconds.
          </p>
          <a href="#top" className="inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary hover:bg-indigo-50 transition-colors">
            Start Transcribing — It's Free
          </a>
        </div>
      </section>
    </>
  )
}
