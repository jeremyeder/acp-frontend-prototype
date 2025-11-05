import {
  PageSection,
  Title,
  Alert,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  EmptyState,
} from '@patternfly/react-core'
import { BellIcon } from '@patternfly/react-icons'
import { useNavigate } from 'react-router-dom'
import { mockPendingActions } from '@/data/mockData'

export default function NotificationsPage() {
  const navigate = useNavigate()

  const formatTime = (isoString: string) => {
    const now = new Date()
    const date = new Date(isoString)
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 60) {
      return `${diffMins}m ago`
    }
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) {
      return `${diffHours}h ago`
    }
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
  }

  const getPriorityVariant = (priority: number) => {
    if (priority === 1) return 'danger'
    if (priority === 2) return 'warning'
    return 'info'
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem isActive>Notifications</BreadcrumbItem>
        </Breadcrumb>

        <Title headingLevel="h1" size="2xl" style={{ marginTop: '12px' }}>
          All Notifications
        </Title>
        <p style={{ marginTop: '4px', color: '#6a6e73' }}>
          View all pending actions and notifications
        </p>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        {mockPendingActions.length === 0 ? (
          <EmptyState>
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <BellIcon style={{ fontSize: '64px', color: '#6a6e73', marginBottom: '16px' }} />
              <Title headingLevel="h2" size="lg">All caught up!</Title>
              <p style={{ marginTop: '8px', color: '#6a6e73' }}>
                No pending actions require your attention
              </p>
            </div>
          </EmptyState>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '800px' }}>
            {mockPendingActions.map((action) => (
              <Alert
                key={action.id}
                variant={getPriorityVariant(action.priority)}
                isInline
                title={action.title}
                actionLinks={
                  <Button
                    variant="link"
                    isInline
                    onClick={() => navigate(action.link)}
                  >
                    Take action →
                  </Button>
                }
              >
                <div style={{ marginBottom: '8px' }}>
                  {action.description}
                </div>
                <div style={{ fontSize: '12px', color: '#6a6e73' }}>
                  {formatTime(action.createdAt)}
                </div>
              </Alert>
            ))}
          </div>
        )}
      </PageSection>
    </>
  )
}
