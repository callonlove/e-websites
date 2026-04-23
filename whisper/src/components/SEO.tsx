import { Helmet } from '@dr.pogodin/react-helmet'
import { useLocation } from 'react-router-dom'

interface SEOProps {
  title: string
  description: string
  canonical?: string
  keywords?: string
  type?: 'website' | 'article'
  image?: string
  noindex?: boolean
  structuredData?: Record<string, unknown> | Record<string, unknown>[]
}

export default function SEO({
  title,
  description,
  canonical,
  keywords,
  type = 'website',
  image,
  noindex = false,
  structuredData,
}: SEOProps) {
  const { pathname } = useLocation()
  const siteTitle = 'Whisper Transcribe'
  const siteUrl = 'https://supertexthub.com'
  const fullTitle = title === siteTitle ? title : `${title} | ${siteTitle}`
  const normalizedPath = pathname === '/' ? '' : pathname.replace(/\/$/, '')
  const resolvedCanonical = canonical ?? `${siteUrl}${normalizedPath}`
  const resolvedImage = image ?? `${siteUrl}/og-image.svg`
  const structuredDataItems = structuredData
    ? (Array.isArray(structuredData) ? structuredData : [structuredData])
    : []

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={resolvedCanonical} />
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:image" content={resolvedImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={resolvedImage} />

      <link rel="canonical" href={resolvedCanonical} />
      {structuredDataItems.map((item, index) => (
        <script
          key={`ld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </Helmet>
  )
}
