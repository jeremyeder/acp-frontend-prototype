import {
  Card,
  CardTitle,
  CardBody,
  CardFooter,
  Button,
  Label,
  Alert,
} from '@patternfly/react-core'
import { BellIcon, ExclamationCircleIcon } from '@patternfly/react-icons'
import { mockPendingActions } from '@/data/mockData'
import { useNavigate } from 'react-router-dom'

export default function PendingActionsWidget() {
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
    <Card isFullHeight>
      <CardTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BellIcon />
          <span>Pending Actions</span>
          {mockPendingActions.length > 0 && (
            <Label color="red" isCompact>
              {mockPendingActions.length}
            </Label>
          )}
        </div>
      </CardTitle>
      <CardBody>
        {mockPendingActions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: '#6a6e73' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>✅</div>
            <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>
              All caught up!
            </div>
            <div style={{ fontSize: '14px' }}>
              No pending actions require your attention
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {mockPendingActions.slice(0, 3).map((action) => (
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
      </CardBody>
      <CardFooter>
        <Button variant="link" isInline onClick={() => navigate('/notifications')}>
          View all notifications →
        </Button>
      </CardFooter>
    </Card>
  )
}
