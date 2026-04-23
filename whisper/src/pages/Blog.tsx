import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '@/components/SEO'
import { BLOG_POSTS, BLOG_CATEGORY_LABELS, type BlogCategory } from '@/lib/blogPosts'

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState<'all' | BlogCategory>('all')
  const blogUrl = 'https://supertexthub.com/blog'
  const categoryFilters: Array<{ value: 'all' | BlogCategory; label: string }> = [
    { value: 'all', label: 'All Guides' },
    ...Object.entries(BLOG_CATEGORY_LABELS).map(([value, label]) => ({
      value: value as BlogCategory,
      label,
    })),
  ]

  const filteredPosts = useMemo(
    () => (activeCategory === 'all' ? BLOG_POSTS : BLOG_POSTS.filter(post => post.category === activeCategory)),
    [activeCategory],
  )

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Whisper Transcribe Blog',
    url: blogUrl,
    description: 'Guides and tutorials about speech-to-text, Whisper AI, and privacy-first browser transcription.',
    blogPost: BLOG_POSTS.map(post => ({
      '@type': 'BlogPosting',
      headline: post.title,
      datePublished: post.date,
      url: `${blogUrl}/${post.slug}`,
      description: post.excerpt,
      keywords: post.tags.join(', '),
      articleSection: BLOG_CATEGORY_LABELS[post.category],
      author: {
        '@type': 'Organization',
        name: 'Whisper Transcribe',
      },
    })),
  }

  return (
    <>
      <SEO
        title="Speech-to-Text Blog & Guides"
        description="Guides on speech-to-text, Whisper AI, browser transcription, subtitle generation, and privacy-first audio transcription workflows."
        keywords="speech to text guide, whisper ai guide, browser transcription blog, audio transcription tutorials"
        structuredData={blogLd}
      />

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="mb-10 text-3xl font-extrabold text-slate-900">Blog</h1>
        <div className="mb-8 flex flex-wrap gap-2">
          {categoryFilters.map(filter => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveCategory(filter.value)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeCategory === filter.value
                  ? 'border-primary bg-primary text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-primary hover:text-primary'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="space-y-8">
          {filteredPosts.map(post => (
            <article key={post.slug} className="rounded-xl border border-slate-200 p-6 hover:border-slate-300 transition-colors">
              <time className="text-sm text-slate-400">{post.date}</time>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary">{BLOG_CATEGORY_LABELS[post.category]}</p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">
                <Link to={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map(tag => (
                  <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                    {tag}
                  </span>
                ))}
              </div>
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
