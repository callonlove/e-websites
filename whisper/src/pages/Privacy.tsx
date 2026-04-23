import SEO from '@/components/SEO'

export default function Privacy() {
  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Whisper Transcribe privacy policy: your audio and video files are processed locally in-browser and are never uploaded to our servers."
        keywords="privacy-first transcription, no upload transcription, local speech to text privacy"
      />

      <article className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="mb-8 text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none">
          <p><em>Last updated: April 2026</em></p>

          <h2>Overview</h2>
          <p>
            Whisper Transcribe processes all audio and video files directly in your browser using
            WebAssembly. Your files are <strong>never uploaded</strong> to any server. We cannot see,
            store, or access your audio data.
          </p>

          <h2>Data We Collect</h2>
          <p>
            We may collect anonymous usage analytics (page views, device type) to improve the service.
            No personally identifiable information or audio content is ever collected.
          </p>

          <h2>Cookies</h2>
          <p>
            We use essential cookies for site functionality and optional analytics cookies.
            The AI model files are cached in your browser's Cache Storage for performance.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            The Whisper AI model is loaded from Hugging Face's CDN. Model files are cached locally
            after the first load. We may use Google Analytics for anonymous traffic analysis.
          </p>

          <h2>Contact</h2>
          <p>For privacy questions, contact us at privacy@supertexthub.com.</p>
        </div>
      </article>
    </>
  )
}
