import {
  Card,
  CardBody,
  Label,
} from '@patternfly/react-core'
import type { AgentStep, AgentRole } from '@/types'

const agentInfo: Record<
  AgentRole,
  { title: string; icon: string; color: string }
> = {
  PRODUCT_MANAGER: { title: 'Product Manager', icon: '👔', color: 'blue' },
  ARCHITECT: { title: 'Architect', icon: '🏗️', color: 'purple' },
  STAFF_ENGINEER: { title: 'Staff Engineer', icon: '⚙️', color: 'cyan' },
  PRODUCT_OWNER: { title: 'Product Owner', icon: '📋', color: 'green' },
  TEAM_LEAD: { title: 'Team Lead', icon: '👥', color: 'orange' },
  TEAM_MEMBER: { title: 'Team Member', icon: '💻', color: 'gold' },
  DELIVERY_OWNER: { title: 'Delivery Owner', icon: '🚀', color: 'red' },
}

type DiscussionTimelineProps = {
  steps: AgentStep[]
}

export default function DiscussionTimeline({ steps }: DiscussionTimelineProps) {
  const completedSteps = steps.filter((s) => s.status === 'completed')

  if (completedSteps.length === 0) {
    return (
      <Card>
        <CardBody>
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#6a6e73' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>💬</div>
            <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>
              No discussion yet
            </div>
            <div style={{ fontSize: '14px' }}>
              Agent outputs will appear here as they complete their work
            </div>
          </div>
        </CardBody>
      </Card>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {completedSteps.map((step) => {
        const info = agentInfo[step.role]

        return (
          <Card key={step.step} isCompact>
            <CardBody>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ fontSize: '32px', flexShrink: 0 }}>
                  {info.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Label color={info.color as any} isCompact>
                      {info.title}
                    </Label>
                    <span style={{ fontSize: '12px', color: '#6a6e73' }}>
                      Step {step.step}
                    </span>
                    {step.completionTime && (
                      <span style={{ fontSize: '12px', color: '#6a6e73' }}>
                        • {new Date(step.completionTime).toLocaleTimeString()}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: '14px',
                      lineHeight: '1.6',
                      color: '#151515',
                      padding: '12px',
                      backgroundColor: '#f5f5f5',
                      borderRadius: '4px',
                    }}
                  >
                    {step.output || 'No output provided'}
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        )
      })}
    </div>
  )
}
