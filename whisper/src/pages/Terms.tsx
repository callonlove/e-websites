import SEO from '@/components/SEO'

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms of Service"
        description="Terms of service for Whisper Transcribe, the free browser-based speech-to-text and audio/video transcription tool."
      />

      <article className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="mb-8 text-3xl font-extrabold text-slate-900">Terms of Service</h1>
        <div className="prose prose-slate max-w-none">
          <p><em>Last updated: April 2026</em></p>

          <h2>Acceptance</h2>
          <p>
            By using Whisper Transcribe, you agree to these terms. If you disagree, please do not use the service.
          </p>

          <h2>Description</h2>
          <p>
            Whisper Transcribe is a free, browser-based tool that converts audio and video files
            to text using AI. All processing happens locally in your browser.
          </p>

          <h2>Use Restrictions</h2>
          <ul>
            <li>Do not use the service for illegal purposes.</li>
            <li>Do not attempt to disrupt or overload the service.</li>
            <li>You are responsible for the content you transcribe.</li>
          </ul>

          <h2>Disclaimer</h2>
          <p>
            The service is provided "as is" without warranty. Transcription accuracy may vary
            depending on audio quality, language, and background noise.
          </p>

          <h2>Contact</h2>
          <p>For questions about these terms, contact us at legal@supertexthub.com.</p>
        </div>
      </article>
    </>
  )
}
