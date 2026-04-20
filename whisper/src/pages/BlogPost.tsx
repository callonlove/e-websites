import { Link, useParams } from 'react-router-dom'
import SEO from '@/components/SEO'

const POSTS: Record<string, { title: string; date: string; content: React.ReactNode }> = {
  'browser-speech-to-text-guide': {
    title: 'The Complete Guide to Browser-Based Speech-to-Text',
    date: '2026-04-15',
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          For years, speech-to-text required uploading audio to cloud services like Google, Amazon, or
          OpenAI's API. But with the rise of WebAssembly and efficient AI models, it's now possible to
          run production-quality transcription directly in your browser.
        </p>

        <h2>How Browser-Based Transcription Works</h2>
        <p>
          Modern browsers support WebAssembly (Wasm), a binary format that runs compiled code at
          near-native speed. AI models like OpenAI's Whisper can be converted to ONNX format and run
          in the browser using the ONNX Runtime Web.
        </p>
        <p>
          When you upload a file to a browser-based tool like Whisper Transcribe, here's what happens:
        </p>
        <ol>
          <li>The browser decodes the audio file using the Web Audio API</li>
          <li>Audio data is sent to a Web Worker (background thread)</li>
          <li>The Whisper ONNX model processes the audio via WebAssembly</li>
          <li>Text results are sent back to the main thread and displayed</li>
        </ol>

        <h2>Advantages Over Cloud Services</h2>
        <ul>
          <li><strong>Privacy</strong> — Your audio never leaves your device</li>
          <li><strong>No cost</strong> — No API fees or subscriptions needed</li>
          <li><strong>No limits</strong> — No rate limiting or usage caps</li>
          <li><strong>Works offline</strong> — After the model is cached, works without internet</li>
        </ul>

        <h2>Limitations</h2>
        <p>
          Browser-based processing has trade-offs: the initial model download (~75MB for whisper-tiny)
          takes time, and inference is slower than server-side GPU processing. For most files under
          30 minutes, the experience is excellent.
        </p>
      </div>
    ),
  },
  'whisper-model-explained': {
    title: "How OpenAI's Whisper Model Works",
    date: '2026-04-10',
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          Whisper is an automatic speech recognition (ASR) system trained on 680,000 hours of
          multilingual and multitask supervised data. Released by OpenAI in September 2022, it's
          become the gold standard for open-source speech recognition.
        </p>

        <h2>Architecture</h2>
        <p>
          Whisper uses a standard Transformer encoder-decoder architecture. The audio is converted
          to a log-Mel spectrogram, processed by the encoder, and the decoder generates text tokens
          autoregressively.
        </p>

        <h2>Model Sizes</h2>
        <p>Whisper comes in five sizes, from tiny (39M parameters) to large (1.5B parameters):</p>
        <ul>
          <li><strong>tiny</strong> — 39M params, ~75MB, fastest, good accuracy</li>
          <li><strong>base</strong> — 74M params, ~142MB, better accuracy</li>
          <li><strong>small</strong> — 244M params, ~466MB, great accuracy</li>
          <li><strong>medium</strong> — 769M params, ~1.5GB, excellent accuracy</li>
          <li><strong>large</strong> — 1.5B params, ~3GB, best accuracy</li>
        </ul>
        <p>
          For browser use, we use the <strong>tiny</strong> model, which provides a good balance
          of accuracy and download size.
        </p>

        <h2>Capabilities</h2>
        <p>Beyond transcription, Whisper can also:</p>
        <ul>
          <li>Detect the spoken language automatically</li>
          <li>Translate speech to English</li>
          <li>Add word-level timestamps</li>
          <li>Handle background noise and accents well</li>
        </ul>
      </div>
    ),
  },
  'privacy-first-transcription': {
    title: 'Why Privacy-First Transcription Matters',
    date: '2026-04-05',
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          When you upload an audio file to a transcription service, you're trusting them with
          potentially sensitive information. Meeting recordings, personal notes, medical dictations,
          legal conversations — all of these contain private data.
        </p>

        <h2>The Problem With Cloud Transcription</h2>
        <p>
          Most transcription services work by uploading your audio to their servers. This creates
          several risks:
        </p>
        <ul>
          <li><strong>Data breaches</strong> — Your audio could be exposed if the service is hacked</li>
          <li><strong>Data mining</strong> — Some services may analyze your audio for advertising</li>
          <li><strong>Compliance</strong> — Uploading sensitive data may violate HIPAA, GDPR, or other regulations</li>
          <li><strong>Subpoenas</strong> — Stored audio could be subject to legal discovery</li>
        </ul>

        <h2>The Browser-Native Solution</h2>
        <p>
          By running AI models directly in your browser, Whisper Transcribe eliminates all of these
          risks. Your audio files are decoded and processed entirely on your device. Nothing is sent
          to any server — we literally cannot see your data even if we wanted to.
        </p>

        <h2>How We Verify This</h2>
        <p>
          You can verify our privacy claims yourself:
        </p>
        <ol>
          <li>Open your browser's Developer Tools (F12)</li>
          <li>Go to the Network tab</li>
          <li>Upload and transcribe a file</li>
          <li>You'll see that no audio data is sent anywhere</li>
        </ol>
        <p>
          The only network requests are to load the AI model from Hugging Face's CDN, which is
          cached after the first download.
        </p>
      </div>
    ),
  },
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? POSTS[slug] : undefined

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Post not found</h1>
        <Link to="/blog" className="mt-4 inline-block text-primary hover:underline">Back to blog</Link>
      </div>
    )
  }

  return (
    <>
      <SEO title={post.title} description={`Published on ${post.date}`} />

      <article className="mx-auto max-w-3xl px-4 py-16">
        <Link to="/blog" className="mb-6 inline-block text-sm text-primary hover:underline">&larr; Back to blog</Link>
        <time className="block text-sm text-slate-400">{post.date}</time>
        <h1 className="mt-2 mb-8 text-3xl font-extrabold text-slate-900">{post.title}</h1>
        {post.content}
      </article>
    </>
  )
}
