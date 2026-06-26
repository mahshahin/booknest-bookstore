import { BookOpen } from 'lucide-react'
import SEO from '../common/SEO.jsx'
import { Container, EmptyState, Heading, Section } from '../ui'

function PageShell({ title, description, path = '/' }) {
  return (
    <Section>
      <SEO title={title} description={description} path={path} />
      <Container className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <Heading variant="h1">{title}</Heading>
          <Heading variant="subtitle">{description}</Heading>
        </div>
        <EmptyState
          icon={<BookOpen aria-hidden="true" size={22} />}
          title={`${title} is coming soon`}
          description="This area is prepared in the app architecture and will be expanded in a future sprint."
        />
      </Container>
    </Section>
  )
}

export default PageShell
