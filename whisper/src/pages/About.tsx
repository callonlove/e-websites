import SEO from '@/components/SEO'

export default function About() {
  return (
    <>
      <SEO
        title="About Whisper Transcribe"
        description="Learn how Whisper Transcribe delivers private speech-to-text in your browser using Whisper AI, WebAssembly, and local processing."
        keywords="about whisper transcribe, browser speech to text, private transcription technology"
      />

      <article className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="mb-8 text-3xl font-extrabold text-slate-900">About Whisper Transcribe</h1>
        <div className="prose prose-slate max-w-none">
          <p>
            Whisper Transcribe is a free, privacy-first tool that converts audio and video files
            to text directly in your browser. Built on OpenAI's Whisper model via Hugging Face
            Transformers.js, it provides accurate transcription without ever uploading your files.
          </p>

          <h2>How It Works</h2>
          <p>
            When you upload a file, it's decoded in your browser and sent to a Web Worker that runs
            the Whisper AI model using WebAssembly. The model (about 75MB) is downloaded once and
            cached for future use. No data ever leaves your device.
          </p>

          <h2>Technology</h2>
          <ul>
            <li><strong>Whisper AI</strong> — OpenAI's open-source speech recognition model</li>
            <li><strong>Transformers.js</strong> — Hugging Face's JavaScript ML library</li>
            <li><strong>ONNX Runtime</strong> — Optimized inference in the browser via WebAssembly</li>
            <li><strong>React + Vite</strong> — Fast, modern web framework</li>
            <li><strong>Cloudflare Pages</strong> — Global CDN for fast delivery</li>
          </ul>

          <h2>Open Source</h2>
          <p>
            Whisper Transcribe is built with open-source tools. The Whisper model, Transformers.js
            library, and ONNX runtime are all freely available.
          </p>
        </div>
      </article>
    </>
  )
}
