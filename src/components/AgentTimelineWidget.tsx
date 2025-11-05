import {
  Card,
  CardTitle,
  CardBody,
  CardFooter,
  Button,
  Label,
} from '@patternfly/react-core'
import { HistoryIcon } from '@patternfly/react-icons'
import { useNavigate } from 'react-router-dom'
import { mockAgentActivity } from '@/data/mockData'
import type { AgentRole } from '@/types'

const agentIcons: Record<AgentRole, string> = {
  PRODUCT_MANAGER: '👔',
  ARCHITECT: '🏗️',
  STAFF_ENGINEER: '⚙️',
  PRODUCT_OWNER: '📋',
  TEAM_LEAD: '👥',
  TEAM_MEMBER: '💻',
  DELIVERY_OWNER: '🚀',
}

const agentColors: Record<AgentRole, string> = {
  PRODUCT_MANAGER: 'blue',
  ARCHITECT: 'purple',
  STAFF_ENGINEER: 'cyan',
  PRODUCT_OWNER: 'green',
  TEAM_LEAD: 'orange',
  TEAM_MEMBER: 'gold',
  DELIVERY_OWNER: 'red',
}

export default function AgentTimelineWidget() {
  const navigate = useNavigate()

  const formatTime = (isoString: string) => {
    const date = new Date(isoString)
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  }

  const formatRole = (role: AgentRole) => {
    return role
      .split('_')
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(' ')
  }

  return (
    <Card isFullHeight>
      <CardTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <HistoryIcon />
          <span>Agent Activity Timeline</span>
        </div>
      </CardTitle>
      <CardBody>
        <div style={{ marginBottom: '12px' }}>
          <span style={{ fontSize: '28px', fontWeight: 600, color: '#151515' }}>
            {mockAgentActivity.length}
          </span>
          <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6a6e73' }}>
            agent actions in the last 24 hours
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {mockAgentActivity.slice(0, 3).map((activity) => (
            <div
              key={activity.id}
              style={{
                display: 'flex',
                alignItems: 'start',
                gap: '12px',
                padding: '12px',
                borderRadius: '4px',
                backgroundColor: '#f5f5f5',
              }}
            >
              <div style={{ fontSize: '24px', flexShrink: 0 }}>
                {agentIcons[activity.agentRole]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <Label color={agentColors[activity.agentRole] as any} isCompact>
                    {formatRole(activity.agentRole)}
                  </Label>
                  <span style={{ fontSize: '12px', color: '#6a6e73' }}>
                    {formatTime(activity.timestamp)}
                  </span>
                </div>
                <div style={{ fontSize: '14px', color: '#151515', marginBottom: '4px' }}>
                  {activity.action}
                </div>
                <div style={{ fontSize: '12px', color: '#6a6e73' }}>
                  <span style={{ fontWeight: 600 }}>{activity.target}</span>
                  {' • '}
                  {activity.projectName}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
      <CardFooter>
        <Button variant="link" isInline onClick={() => navigate('/timeline')}>
          View full timeline →
        </Button>
      </CardFooter>
    </Card>
  )
}
