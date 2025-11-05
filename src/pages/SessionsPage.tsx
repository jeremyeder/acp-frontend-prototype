import {
  PageSection,
  Title,
  Card,
  CardBody,
  Gallery,
  GalleryItem,
  Label,
  Breadcrumb,
  BreadcrumbItem,
  EmptyState,
} from '@patternfly/react-core'
import { CheckCircleIcon, InProgressIcon } from '@patternfly/react-icons'
import { useNavigate } from 'react-router-dom'
import { mockCompletedSessions } from '@/data/mockData'

export default function SessionsPage() {
  const navigate = useNavigate()

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleString()
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem isActive>Sessions</BreadcrumbItem>
        </Breadcrumb>

        <Title headingLevel="h1" size="2xl" style={{ marginTop: '12px' }}>
          All Sessions
        </Title>
        <p style={{ marginTop: '4px', color: '#6a6e73' }}>
          View all agentic sessions across your projects
        </p>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        {mockCompletedSessions.length === 0 ? (
          <EmptyState>
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <InProgressIcon style={{ fontSize: '64px', color: '#6a6e73', marginBottom: '16px' }} />
              <Title headingLevel="h2" size="lg">No sessions yet</Title>
              <p style={{ marginTop: '8px', color: '#6a6e73' }}>
                Completed sessions will appear here
              </p>
            </div>
          </EmptyState>
        ) : (
          <Gallery hasGutter minWidths={{ default: '100%', md: '400px' }}>
            {mockCompletedSessions.map((session) => (
              <GalleryItem key={session.id}>
                <Card
                  isClickable
                  onClick={() => navigate(`/sessions/${session.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <CardBody>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <CheckCircleIcon color="var(--pf-v6-global--success-color--100)" />
                        <span style={{ fontWeight: 600, fontSize: '16px' }}>
                          {session.name}
                        </span>
                      </div>
                      <Label color="green" isCompact>
                        Completed
                      </Label>
                    </div>

                    <div style={{ fontSize: '14px', color: '#6a6e73', marginBottom: '12px' }}>
                      {session.summary}
                    </div>

                    <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#6a6e73' }}>
                      <div>
                        <strong>Project:</strong> {session.projectName}
                      </div>
                      <div>
                        <strong>Completed:</strong> {formatDateTime(session.completionTime)}
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </GalleryItem>
            ))}
          </Gallery>
        )}
      </PageSection>
    </>
  )
}
