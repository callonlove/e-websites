import { Link } from 'react-router-dom'
import SEO from '@/components/SEO'

const POSTS = [
  {
    slug: 'browser-speech-to-text-guide',
    title: 'The Complete Guide to Browser-Based Speech-to-Text',
    excerpt: 'Learn how modern WebAssembly and AI models make it possible to transcribe audio entirely in your browser — no cloud services needed.',
    date: '2026-04-15',
  },
  {
    slug: 'whisper-model-explained',
    title: 'How OpenAI\'s Whisper Model Works',
    excerpt: 'A deep dive into the architecture behind Whisper, the open-source speech recognition model that powers this tool.',
    date: '2026-04-10',
  },
  {
    slug: 'privacy-first-transcription',
    title: 'Why Privacy-First Transcription Matters',
    excerpt: 'Your voice data is sensitive. Learn why processing audio locally in your browser is the safest approach.',
    date: '2026-04-05',
  },
]

export default function Blog() {
  return (
    <>
      <SEO title="Blog" description="Articles about speech-to-text, Whisper AI, browser-based ML, and audio transcription best practices." />

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="mb-10 text-3xl font-extrabold text-slate-900">Blog</h1>
        <div className="space-y-8">
          {POSTS.map(post => (
            <article key={post.slug} className="rounded-xl border border-slate-200 p-6 hover:border-slate-300 transition-colors">
              <time className="text-sm text-slate-400">{post.date}</time>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">
                <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`} className="mt-3 inline-block text-sm font-medium text-primary hover:underline">
                Read more &rarr;
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
