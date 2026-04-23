import { Link, useParams } from 'react-router-dom'
import SEO from '@/components/SEO'
import { BLOG_POSTS_BY_SLUG, BLOG_POSTS, BLOG_CATEGORY_LABELS, type BlogPostEntry } from '@/lib/blogPosts'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const postSlug = slug ?? ''
  const post = postSlug ? BLOG_POSTS_BY_SLUG[postSlug] : undefined

  if (!post) {
    return (
      <>
        <SEO
          title="Post Not Found"
          description="The requested blog post was not found."
          canonical="https://supertexthub.com/blog"
          noindex
        />
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Post not found</h1>
          <Link to="/blog" className="mt-4 inline-block text-primary hover:underline">Back to blog</Link>
        </div>
      </>
    )
  }

  const postUrl = `https://supertexthub.com/blog/${postSlug}`
  const relatedPosts = post.relatedSlugs
    .map(relatedSlug => BLOG_POSTS_BY_SLUG[relatedSlug])
    .filter((relatedPost): relatedPost is BlogPostEntry => Boolean(relatedPost))
  const fallbackRelatedPosts = BLOG_POSTS.filter(item => item.slug !== post.slug).slice(0, 3)
  const displayRelatedPosts = relatedPosts.length > 0 ? relatedPosts : fallbackRelatedPosts

  const blogPostingLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    dateModified: post.date,
    description: post.description,
    keywords: post.tags.join(', '),
    articleSection: BLOG_CATEGORY_LABELS[post.category],
    url: postUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    image: 'https://supertexthub.com/og-image.svg',
    author: {
      '@type': 'Organization',
      name: 'Whisper Transcribe',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Whisper Transcribe',
      logo: {
        '@type': 'ImageObject',
        url: 'https://supertexthub.com/favicon.svg',
      },
    },
  }

  return (
    <>
      <SEO title={post.title} description={post.description} type="article" structuredData={blogPostingLd} />

      <article className="mx-auto max-w-3xl px-4 py-16">
        <Link to="/blog" className="mb-6 inline-block text-sm text-primary hover:underline">&larr; Back to blog</Link>
        <time className="block text-sm text-slate-400">{post.date}</time>
        <p className="mt-2 text-xs font-medium uppercase tracking-wide text-primary">{BLOG_CATEGORY_LABELS[post.category]}</p>
        <h1 className="mt-2 mb-8 text-3xl font-extrabold text-slate-900">{post.title}</h1>
        <div className="mb-8 flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
              {tag}
            </span>
          ))}
        </div>
        {post.content}

        <section className="mt-12 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-bold text-slate-900">{post.cta.title}</h2>
          <p className="mt-2 text-sm text-slate-600">{post.cta.description}</p>
          <Link
            to={post.cta.to}
            className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            {post.cta.label}
          </Link>
        </section>

        <section className="mt-14 border-t border-slate-200 pt-8">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Related Guides</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {displayRelatedPosts.map(relatedPost => (
              <article key={relatedPost.slug} className="rounded-xl border border-slate-200 p-4 hover:border-slate-300 transition-colors">
                <time className="text-xs text-slate-400">{relatedPost.date}</time>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  <Link to={`/blog/${relatedPost.slug}`} className="hover:text-primary transition-colors">
                    {relatedPost.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-slate-600">{relatedPost.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      </article>
    </>
  )
}
