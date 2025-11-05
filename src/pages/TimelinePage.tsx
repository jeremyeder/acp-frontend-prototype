import {
  PageSection,
  Title,
  Breadcrumb,
  BreadcrumbItem,
  Card,
  CardBody,
  Label,
} from '@patternfly/react-core'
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

export default function TimelinePage() {
  const formatDateTime = (isoString: string) => {
    return new Date(isoString).toLocaleString()
  }

  const formatRole = (role: AgentRole) => {
    return role
      .split('_')
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(' ')
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem isActive>Timeline</BreadcrumbItem>
        </Breadcrumb>

        <Title headingLevel="h1" size="2xl" style={{ marginTop: '12px' }}>
          Agent Activity Timeline
        </Title>
        <p style={{ marginTop: '4px', color: '#6a6e73' }}>
          Complete history of all agent activities across your projects
        </p>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        <Card>
          <CardBody>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {mockAgentActivity.map((activity) => (
                <div
                  key={activity.id}
                  style={{
                    display: 'flex',
                    alignItems: 'start',
                    gap: '16px',
                    padding: '16px',
                    borderRadius: '4px',
                    backgroundColor: '#f5f5f5',
                    borderLeft: `4px solid var(--pf-v6-global--palette--${agentColors[activity.agentRole]}-300)`,
                  }}
                >
                  <div style={{ fontSize: '32px', flexShrink: 0 }}>
                    {agentIcons[activity.agentRole]}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                      <Label color={agentColors[activity.agentRole] as any} isCompact>
                        {formatRole(activity.agentRole)}
                      </Label>
                      <Label color="blue" isCompact>
                        {activity.projectName}
                      </Label>
                      <span style={{ fontSize: '13px', color: '#6a6e73' }}>
                        {formatDateTime(activity.timestamp)}
                      </span>
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>
                      {activity.action}
                    </div>
                    <div style={{ fontSize: '14px', color: '#6a6e73' }}>
                      Target: <strong>{activity.target}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </PageSection>
    </>
  )
}
