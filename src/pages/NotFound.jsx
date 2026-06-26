import { NavLink } from 'react-router-dom'
import SEO from '../components/common/SEO.jsx'
import { Button, Container, EmptyState, Section } from '../components/ui'

function NotFound() {
  return (
    <Section>
      <SEO
        title="Page Not Found"
        description="The BookNest page you are looking for does not exist or has moved."
        path="/404"
      />
      <Container>
        <EmptyState
          title="Page not found"
          description="The page you are looking for does not exist or has moved."
          action={
            <Button as={NavLink} to="/">
              Back to home
            </Button>
          }
        />
      </Container>
    </Section>
  )
}

export default NotFound
