import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type BlogCategory = 'format-guides' | 'workflows' | 'foundations' | 'privacy'

export const BLOG_CATEGORY_LABELS: Record<BlogCategory, string> = {
  'format-guides': 'Format Guides',
  workflows: 'Workflows',
  foundations: 'Foundations',
  privacy: 'Privacy',
}

interface BlogPostCta {
  title: string
  description: string
  to: string
  label: string
}

export interface BlogPostEntry {
  slug: string
  title: string
  excerpt: string
  description: string
  date: string
  category: BlogCategory
  tags: string[]
  cta: BlogPostCta
  relatedSlugs: string[]
  content: ReactNode
}

export const BLOG_POSTS: BlogPostEntry[] = [
  {
    slug: 'wav-to-text-guide',
    title: 'How to Convert WAV to Text Accurately',
    excerpt: 'A practical WAV to text workflow: audio cleanup, browser transcription, and quick edits for cleaner transcripts.',
    date: '2026-04-23',
    description: 'Learn a reliable WAV to text workflow, from audio prep to transcription and editing, using private browser-based Whisper transcription.',
    category: 'format-guides',
    tags: ['wav to text', 'audio transcription', 'speech to text'],
    cta: {
      title: 'Convert WAV Files Now',
      description: 'Run private in-browser transcription for WAV recordings with no upload.',
      to: '/wav-to-text',
      label: 'Try WAV to Text',
    },
    relatedSlugs: ['m4a-to-text-guide', 'lecture-transcription-guide', 'browser-speech-to-text-guide'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          WAV files are one of the easiest formats for speech recognition because they are usually
          uncompressed and preserve more detail than heavily compressed audio. If you need clean
          transcripts for interviews, classes, or meetings, WAV is often the best source format.
        </p>

        <h2>Quick WAV to Text Workflow</h2>
        <ol>
          <li>Record or export audio as WAV when possible.</li>
          <li>Trim long silence sections and loud background noise.</li>
          <li>Open a dedicated <Link to="/wav-to-text">WAV to Text Converter</Link>.</li>
          <li>Transcribe in-browser and review names, numbers, and acronyms.</li>
          <li>Export the final transcript as TXT or subtitle format if needed.</li>
        </ol>

        <h2>How to Improve Accuracy</h2>
        <ul>
          <li>Use mono voice recordings when available.</li>
          <li>Keep the microphone close and stable.</li>
          <li>Split very long recordings into smaller parts.</li>
          <li>Choose the correct language instead of auto-detect when you know it.</li>
        </ul>

        <h2>When to Use Audio to Text Instead</h2>
        <p>
          If you work with mixed file types (MP3, M4A, FLAC, OGG), start from a general{' '}
          <Link to="/audio-to-text">Audio to Text Converter</Link>. Use the WAV-specific page when
          your workflow is mostly WAV and you want a focused entry point.
        </p>
      </div>
    ),
  },
  {
    slug: 'm4a-to-text-guide',
    title: 'M4A to Text: Fast Browser Workflow',
    excerpt: 'Learn the fastest way to convert M4A recordings to text with private in-browser transcription and no file upload.',
    date: '2026-04-22',
    description: 'Convert M4A to text quickly with a simple browser workflow for voice memos, meetings, and interviews, without file uploads.',
    category: 'format-guides',
    tags: ['m4a to text', 'voice memo transcription', 'audio to text'],
    cta: {
      title: 'Transcribe M4A Voice Memos',
      description: 'Convert iPhone and mobile voice recordings to text instantly.',
      to: '/m4a-to-text',
      label: 'Try M4A to Text',
    },
    relatedSlugs: ['wav-to-text-guide', 'lecture-transcription-guide', 'meeting-transcript-template-guide'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          M4A is common for phone recordings and voice memos, especially on iOS devices. The format
          is compact and usually high enough quality for accurate speech-to-text.
        </p>

        <h2>Best Use Cases for M4A to Text</h2>
        <ul>
          <li>iPhone Voice Memos</li>
          <li>Lecture recordings</li>
          <li>Meeting summaries</li>
          <li>Podcast draft transcripts</li>
        </ul>

        <h2>Step-by-Step Conversion</h2>
        <ol>
          <li>Export your voice memo as an M4A file.</li>
          <li>Open the <Link to="/m4a-to-text">M4A to Text Converter</Link>.</li>
          <li>Upload the file and run transcription locally in your browser.</li>
          <li>Scan and fix speaker names or domain-specific terms.</li>
          <li>Save the output for notes, documentation, or publishing.</li>
        </ol>

        <h2>Privacy Advantage</h2>
        <p>
          Browser-based transcription is especially useful for sensitive recordings because files do
          not need to be uploaded to a remote server. For teams with mixed formats, you can switch to{' '}
          <Link to="/audio-to-text">Audio to Text</Link> and keep the same privacy-first workflow.
        </p>
      </div>
    ),
  },
  {
    slug: 'mp4-to-text-guide',
    title: 'MP4 to Text: Extract Transcripts from Video',
    excerpt: 'Step-by-step guide to convert MP4 video to text, improve transcript quality, and export results for notes or subtitles.',
    date: '2026-04-21',
    description: 'Convert MP4 video to text with a practical workflow for interviews, webinars, and training videos, including subtitle-ready output.',
    category: 'format-guides',
    tags: ['mp4 to text', 'video transcription', 'subtitle workflow'],
    cta: {
      title: 'Convert MP4 Videos to Text',
      description: 'Extract speech from MP4 files in your browser and export transcript-ready text.',
      to: '/mp4-to-text',
      label: 'Try MP4 to Text',
    },
    relatedSlugs: ['podcast-transcription-workflow', 'wav-to-text-guide', 'm4a-to-text-guide'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          When your source is video, MP4 to text conversion helps you repurpose content into
          transcripts, summaries, blog drafts, and subtitles. You can extract speech from webinars,
          interviews, tutorials, and screen recordings in one workflow.
        </p>

        <h2>Recommended MP4 to Text Process</h2>
        <ol>
          <li>Start with a clear-audio MP4 file.</li>
          <li>Open the <Link to="/mp4-to-text">MP4 to Text Converter</Link> or general <Link to="/video-to-text">Video to Text</Link> page.</li>
          <li>Run transcription and review punctuation and sentence boundaries.</li>
          <li>Split transcript sections by topic for easier reuse.</li>
          <li>Export as TXT for docs or generate subtitles for players.</li>
        </ol>

        <h2>From Transcript to Subtitles</h2>
        <p>
          If your final goal is captions, send your result to the{' '}
          <Link to="/subtitle-generator">Subtitle Generator</Link> and export SRT/VTT files for
          YouTube, course platforms, or media players.
        </p>

        <h2>Quality Tips</h2>
        <ul>
          <li>Prefer files with less background music.</li>
          <li>Use normalized speaker volume before transcription.</li>
          <li>For long videos, process in segments for easier review.</li>
        </ul>
      </div>
    ),
  },
  {
    slug: 'meeting-transcript-template-guide',
    title: 'Meeting Transcript Template: Practical Format for Fast Notes',
    excerpt: 'Use this meeting transcript template workflow to turn raw recordings into clear summaries and action items in minutes.',
    date: '2026-04-20',
    description: 'A practical meeting transcript template workflow for cleaner meeting notes, decisions, and action items from audio recordings.',
    category: 'workflows',
    tags: ['meeting transcript template', 'meeting notes', 'meeting recording to text'],
    cta: {
      title: 'Generate Your Meeting Transcript',
      description: 'Create searchable meeting transcripts with timestamps in one flow.',
      to: '/meeting-transcript',
      label: 'Try Meeting Transcript',
    },
    relatedSlugs: ['m4a-to-text-guide', 'lecture-transcription-guide', 'privacy-first-transcription'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          A transcript is most useful when it is structured, not just raw text. With the right template,
          you can quickly capture key decisions, owners, and deadlines from any meeting recording.
        </p>

        <h2>Simple Meeting Transcript Template</h2>
        <ul>
          <li><strong>Meeting Info</strong>: date, participants, topic</li>
          <li><strong>Agenda Sections</strong>: section-by-section notes</li>
          <li><strong>Key Decisions</strong>: what was agreed</li>
          <li><strong>Action Items</strong>: owner + due date</li>
          <li><strong>Risks / Blockers</strong>: unresolved issues</li>
        </ul>

        <h2>Workflow</h2>
        <ol>
          <li>Generate the raw text with <Link to="/meeting-transcript">Meeting Transcript Generator</Link>.</li>
          <li>Clean obvious transcription errors (names, product terms, numbers).</li>
          <li>Map transcript lines into the template sections.</li>
          <li>Publish a concise summary for teammates.</li>
        </ol>

        <h2>Tip for Better Team Adoption</h2>
        <p>
          Keep your output short: one paragraph summary + five action items max. For mixed audio types,
          start from <Link to="/audio-to-text">Audio to Text</Link> and then move into the same template.
        </p>
      </div>
    ),
  },
  {
    slug: 'podcast-transcription-workflow',
    title: 'Podcast Transcription Workflow (From Audio to Publish)',
    excerpt: 'A lightweight podcast transcription workflow to turn episodes into searchable text, show notes, and subtitle-ready assets.',
    date: '2026-04-19',
    description: 'Learn a practical podcast transcription workflow that turns episode audio into transcripts, summaries, and subtitle-ready outputs.',
    category: 'workflows',
    tags: ['podcast transcription', 'mp3 to text', 'show notes workflow'],
    cta: {
      title: 'Start Podcast Transcription',
      description: 'Transcribe MP3 episodes and repurpose them into notes and subtitles.',
      to: '/mp3-to-text',
      label: 'Try MP3 to Text',
    },
    relatedSlugs: ['mp4-to-text-guide', 'wav-to-text-guide', 'meeting-transcript-template-guide'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          Podcast transcription helps with accessibility, SEO, and content repurposing. A single episode
          transcript can become show notes, quotes, clips, and newsletter content.
        </p>

        <h2>Podcast Transcription Pipeline</h2>
        <ol>
          <li>Upload MP3/WAV to <Link to="/mp3-to-text">MP3 to Text</Link> or <Link to="/audio-to-text">Audio to Text</Link>.</li>
          <li>Normalize speaker names and frequent terms.</li>
          <li>Split transcript into sections by topic.</li>
          <li>Extract highlights for show notes.</li>
          <li>Create captions via <Link to="/subtitle-generator">Subtitle Generator</Link> if publishing video clips.</li>
        </ol>

        <h2>Editing Rules That Save Time</h2>
        <ul>
          <li>Keep spoken tone but remove filler words.</li>
          <li>Correct technical nouns and brand names first.</li>
          <li>Leave timestamps every 2-3 minutes for reference.</li>
        </ul>

        <h2>Output Formats</h2>
        <p>
          Use TXT for editorial workflows, then convert key clips to SRT/VTT for social and video
          channels. This keeps one transcript serving multiple distribution needs.
        </p>
      </div>
    ),
  },
  {
    slug: 'lecture-transcription-guide',
    title: 'Lecture Transcription Guide: Capture Notes from Class Recordings',
    excerpt: 'Convert class recordings into structured lecture notes with a repeatable transcription and review workflow.',
    date: '2026-04-18',
    description: 'A lecture transcription guide for turning class recordings into clear, searchable notes and study materials.',
    category: 'workflows',
    tags: ['lecture transcription', 'class recording to text', 'study notes'],
    cta: {
      title: 'Transcribe Lecture Audio',
      description: 'Turn class recordings into searchable text and study-ready notes.',
      to: '/audio-to-text',
      label: 'Try Audio to Text',
    },
    relatedSlugs: ['m4a-to-text-guide', 'wav-to-text-guide', 'meeting-transcript-template-guide'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          Lecture recordings are easier to review when converted into searchable text. A good workflow
          helps students and training teams transform long recordings into concise study notes.
        </p>

        <h2>Lecture to Notes Workflow</h2>
        <ol>
          <li>Transcribe source files with <Link to="/m4a-to-text">M4A to Text</Link> or <Link to="/wav-to-text">WAV to Text</Link>.</li>
          <li>Break transcript by chapter or topic headings.</li>
          <li>Highlight definitions, formulas, and key examples.</li>
          <li>Create a one-page summary for revision.</li>
        </ol>

        <h2>Accuracy Tips for Classrooms</h2>
        <ul>
          <li>Place the recorder closer to the lecturer than to students.</li>
          <li>Reduce room echo where possible.</li>
          <li>Transcribe each lecture separately instead of bundling weeks together.</li>
        </ul>

        <h2>Reuse Your Transcript</h2>
        <p>
          The same transcript can support flashcards, quiz prep, and learning documentation. If you also
          need formal summary notes, apply the same structure used in meeting notes templates.
        </p>
      </div>
    ),
  },
  {
    slug: 'browser-speech-to-text-guide',
    title: 'The Complete Guide to Browser-Based Speech-to-Text',
    excerpt: 'Learn how modern WebAssembly and AI models make it possible to transcribe audio entirely in your browser — no cloud services needed.',
    date: '2026-04-15',
    description: 'Learn how browser speech-to-text works with WebAssembly and Whisper AI, including privacy, speed, and practical transcription tips.',
    category: 'foundations',
    tags: ['browser speech to text', 'whisper ai', 'local transcription'],
    cta: {
      title: 'Try Browser Speech to Text',
      description: 'Transcribe audio and video privately without uploading your files.',
      to: '/audio-to-text',
      label: 'Start Transcribing',
    },
    relatedSlugs: ['privacy-first-transcription', 'whisper-model-explained', 'wav-to-text-guide'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          For years, speech-to-text required uploading audio to cloud services like Google, Amazon, or
          OpenAI&apos;s API. But with the rise of WebAssembly and efficient AI models, it&apos;s now possible to
          run production-quality transcription directly in your browser.
        </p>

        <h2>How Browser-Based Transcription Works</h2>
        <p>
          Modern browsers support WebAssembly (Wasm), a binary format that runs compiled code at
          near-native speed. AI models like OpenAI&apos;s Whisper can be converted to ONNX format and run
          in the browser using the ONNX Runtime Web.
        </p>
        <p>
          When you upload a file to a browser-based tool like Whisper Transcribe, here&apos;s what happens:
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
  {
    slug: 'whisper-model-explained',
    title: "How OpenAI's Whisper Model Works",
    excerpt: 'A deep dive into the architecture behind Whisper, the open-source speech recognition model that powers this tool.',
    date: '2026-04-10',
    description: 'A practical breakdown of the Whisper model architecture, model sizes, and why whisper-tiny works well for browser transcription.',
    category: 'foundations',
    tags: ['whisper model', 'speech recognition model', 'asr architecture'],
    cta: {
      title: 'Use Whisper in Your Browser',
      description: 'Try a practical Whisper-powered speech-to-text tool now.',
      to: '/audio-to-text',
      label: 'Try Whisper Transcription',
    },
    relatedSlugs: ['browser-speech-to-text-guide', 'wav-to-text-guide', 'privacy-first-transcription'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          Whisper is an automatic speech recognition (ASR) system trained on 680,000 hours of
          multilingual and multitask supervised data. Released by OpenAI in September 2022, it&apos;s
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
  {
    slug: 'privacy-first-transcription',
    title: 'Why Privacy-First Transcription Matters',
    excerpt: 'Your voice data is sensitive. Learn why processing audio locally in your browser is the safest approach.',
    date: '2026-04-05',
    description: 'Understand privacy risks in cloud transcription and why local in-browser speech-to-text is a safer approach for sensitive audio.',
    category: 'privacy',
    tags: ['private transcription', 'no upload transcription', 'local speech to text'],
    cta: {
      title: 'Transcribe Privately',
      description: 'Run speech-to-text locally and keep sensitive audio off external servers.',
      to: '/audio-to-text',
      label: 'Use Private Transcription',
    },
    relatedSlugs: ['browser-speech-to-text-guide', 'meeting-transcript-template-guide', 'm4a-to-text-guide'],
    content: (
      <div className="prose prose-slate max-w-none">
        <p>
          When you upload an audio file to a transcription service, you&apos;re trusting them with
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
          <li>Open your browser&apos;s Developer Tools (F12)</li>
          <li>Go to the Network tab</li>
          <li>Upload and transcribe a file</li>
          <li>You&apos;ll see that no audio data is sent anywhere</li>
        </ol>
        <p>
          The only network requests are to load the AI model from Hugging Face&apos;s CDN, which is
          cached after the first download.
        </p>
      </div>
    ),
  },
]

export const BLOG_POSTS_BY_SLUG: Record<string, BlogPostEntry> = Object.fromEntries(
  BLOG_POSTS.map(post => [post.slug, post]),
) as Record<string, BlogPostEntry>
