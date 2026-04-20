import SEO from '@/components/SEO'
import Transcriber from '@/components/Transcriber'
import { TOOL_PAGES } from '@/lib/constants'

interface ToolPageProps {
  slug: string
}

export default function ToolPage({ slug }: ToolPageProps) {
  const tool = TOOL_PAGES.find(t => t.slug === slug)
  if (!tool) throw new Error(`Unknown tool: ${slug}`)

  return (
    <>
      <SEO title={tool.title} description={tool.description} canonical={`https://whispertranscribe.com/${tool.slug}`} />

      <section className="bg-gradient-to-b from-indigo-50/60 to-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="mb-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">{tool.h1}</h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600">{tool.subtitle}</p>
          <div className="mx-auto max-w-2xl">
            <Transcriber />
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="mx-auto max-w-3xl px-4 py-12">
        <div className="prose prose-slate max-w-none">
          <h2>How It Works</h2>
          <ol>
            <li><strong>Upload</strong> — Drag and drop or browse for your file.</li>
            <li><strong>Process</strong> — The Whisper AI model runs locally in your browser.</li>
            <li><strong>Download</strong> — Copy or download your transcript as TXT or SRT.</li>
          </ol>

          <h2>Why Use This Tool?</h2>
          <ul>
            <li><strong>Privacy-first</strong> — Files are processed entirely in your browser and never uploaded.</li>
            <li><strong>Free forever</strong> — No hidden costs, no usage limits, no account required.</li>
            <li><strong>Multi-format</strong> — Supports WAV, MP3, M4A, FLAC, OGG, MP4, WebM and more.</li>
            <li><strong>99 languages</strong> — Automatic language detection powered by Whisper AI.</li>
          </ul>

          <h2>Frequently Asked Questions</h2>
          <h3>Is my data safe?</h3>
          <p>Yes. Your files never leave your device. All AI processing runs via WebAssembly in your browser.</p>

          <h3>What's the maximum file size?</h3>
          <p>Up to 100MB per file. For longer recordings, we recommend splitting into segments under 30 minutes.</p>

          <h3>How accurate are the transcriptions?</h3>
          <p>Whisper is OpenAI's state-of-the-art speech recognition model. Accuracy is excellent for clear audio in all supported languages.</p>
        </div>
      </section>
    </>
  )
}
