import { Helmet } from 'react-helmet-async'

const siteName = 'BookNest'
const siteUrl = 'https://booknest.example.com'
const defaultDescription =
  'BookNest is a premium online bookstore for curated reads, bestselling authors, and modern book discovery.'

function SEO({
  title = siteName,
  description = defaultDescription,
  path = '/',
  type = 'website',
}) {
  const pageTitle = title === siteName ? siteName : `${title} | ${siteName}`
  const canonicalUrl = `${siteUrl}${path}`
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    description: defaultDescription,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/books?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:site_name" content={siteName} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />

      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  )
}

export default SEO
