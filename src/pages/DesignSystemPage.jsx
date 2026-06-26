import { BookOpen, Inbox } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  Container,
  EmptyState,
  Heading,
  Input,
  LoadingSpinner,
  SearchInput,
  Section,
  Skeleton,
  Tag,
} from '../components/ui'

function ShowcaseBlock({ title, children }) {
  return (
    <Card hover={false} padding="lg" className="space-y-6">
      <Heading variant="h3" className="text-xl">
        {title}
      </Heading>
      {children}
    </Card>
  )
}

function DesignSystemPage() {
  return (
    <Section spacing="lg">
      <Container size="lg" className="space-y-10">
        <div className="max-w-3xl space-y-4">
          <Badge variant="primary">Design System</Badge>
          <Heading variant="h1">BookNest UI Components</Heading>
          <Heading variant="subtitle">
            A development showcase for testing reusable interface primitives,
            variants, spacing, accessibility states, and responsive behavior.
          </Heading>
        </div>

        <div className="grid gap-6">
          <ShowcaseBlock title="Typography">
            <div className="space-y-4">
              <Heading variant="h1">Heading H1</Heading>
              <Heading variant="h2">Heading H2</Heading>
              <Heading variant="h3">Heading H3</Heading>
              <Heading variant="subtitle">
                Subtitle text for supporting copy and quieter context.
              </Heading>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock title="Buttons">
            <div className="flex flex-wrap items-center gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button isLoading>Loading</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock title="Inputs">
            <div className="grid gap-4 md:grid-cols-3">
              <Input id="normal-input" label="Normal" placeholder="Enter text" />
              <Input
                id="disabled-input"
                label="Disabled"
                placeholder="Unavailable"
                disabled
              />
              <SearchInput id="search-input" placeholder="Search components" />
            </div>
          </ShowcaseBlock>

          <ShowcaseBlock title="Cards">
            <div className="grid gap-4 md:grid-cols-3">
              <Card padding="lg" variant="elevated">
                <Heading variant="h3" className="text-lg">
                  Elevated
                </Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                  Soft shadow with hover motion.
                </p>
              </Card>
              <Card padding="lg" variant="outline">
                <Heading variant="h3" className="text-lg">
                  Outline
                </Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                  Border-first surface treatment.
                </p>
              </Card>
              <Card padding="lg" variant="ghost">
                <Heading variant="h3" className="text-lg">
                  Ghost
                </Heading>
                <p className="mt-2 text-sm text-muted-foreground">
                  Minimal container for light grouping.
                </p>
              </Card>
            </div>
          </ShowcaseBlock>

          <div className="grid gap-6 lg:grid-cols-2">
            <ShowcaseBlock title="Badge">
              <div className="flex flex-wrap gap-3">
                <Badge>Neutral</Badge>
                <Badge variant="primary">Primary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="danger">Danger</Badge>
              </div>
            </ShowcaseBlock>

            <ShowcaseBlock title="Tag">
              <div className="flex flex-wrap gap-3">
                <Tag>Default</Tag>
                <Tag variant="muted">Muted</Tag>
                <Tag variant="primary">Primary</Tag>
              </div>
            </ShowcaseBlock>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ShowcaseBlock title="Loading Spinner">
              <div className="flex items-center gap-5">
                <LoadingSpinner size="sm" />
                <LoadingSpinner size="md" />
                <LoadingSpinner size="lg" />
              </div>
            </ShowcaseBlock>

            <ShowcaseBlock title="Skeleton">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Skeleton variant="avatar" />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="title" className="max-w-64" />
                    <Skeleton variant="text" className="max-w-96" />
                  </div>
                </div>
                <Skeleton variant="block" />
              </div>
            </ShowcaseBlock>
          </div>

          <ShowcaseBlock title="Empty State">
            <EmptyState
              icon={<Inbox aria-hidden="true" size={22} />}
              title="No items found"
              description="Use this pattern when a collection has no content, no results, or needs a clear next step."
              action={
                <Button variant="outline">
                  <BookOpen aria-hidden="true" size={16} />
                  Browse books
                </Button>
              }
            />
          </ShowcaseBlock>
        </div>
      </Container>
    </Section>
  )
}

export default DesignSystemPage
