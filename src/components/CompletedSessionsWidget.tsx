import {
  Card,
  CardTitle,
  CardBody,
  CardFooter,
  Gallery,
  GalleryItem,
  Label,
  Button,
} from '@patternfly/react-core'
import { CheckCircleIcon } from '@patternfly/react-icons'
import { useNavigate } from 'react-router-dom'
import { mockCompletedSessions } from '@/data/mockData'

export default function CompletedSessionsWidget() {
  const navigate = useNavigate()

  const formatTime = (isoString: string) => {
    const date = new Date(isoString)
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  }

  return (
    <Card isFullHeight>
      <CardTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircleIcon color="var(--pf-v6-global--success-color--100)" />
          <span>Completed Sessions</span>
        </div>
      </CardTitle>
      <CardBody>
        <div style={{ marginBottom: '12px' }}>
          <span style={{ fontSize: '28px', fontWeight: 600, color: '#151515' }}>
            {mockCompletedSessions.length}
          </span>
          <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6a6e73' }}>
            sessions completed in the last 24 hours
          </span>
        </div>

        <Gallery hasGutter minWidths={{ default: '100%' }}>
          {mockCompletedSessions.slice(0, 2).map((session) => (
            <GalleryItem key={session.id}>
              <Card
                isCompact
                isClickable
                onClick={() => navigate(`/sessions/${session.id}`)}
                style={{ cursor: 'pointer' }}
              >
                <CardBody>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, marginBottom: '4px' }}>
                        {session.name}
                      </div>
                      <div style={{ fontSize: '14px', color: '#6a6e73', marginBottom: '8px' }}>
                        {session.summary}
                      </div>
                      <Label color="blue" isCompact>
                        {session.projectName}
                      </Label>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6a6e73', whiteSpace: 'nowrap', marginLeft: '16px' }}>
                      {formatTime(session.completionTime)}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </GalleryItem>
          ))}
        </Gallery>
      </CardBody>
      <CardFooter>
        <Button variant="link" isInline onClick={() => navigate('/sessions')}>
          View all sessions →
        </Button>
      </CardFooter>
    </Card>
  )
}
