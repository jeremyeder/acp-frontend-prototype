import {
  Gallery,
  GalleryItem,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Flex,
  FlexItem,
  Label,
  Progress,
} from '@patternfly/react-core'
import {
  CheckCircleIcon,
  InProgressIcon,
  PendingIcon,
  ExclamationCircleIcon,
} from '@patternfly/react-icons'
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

const statusIcons = {
  pending: <PendingIcon />,
  running: <InProgressIcon className="pf-v6-u-spin" />,
  completed: <CheckCircleIcon color="var(--pf-v6-global--success-color--100)" />,
  error: (
    <ExclamationCircleIcon color="var(--pf-v6-global--danger-color--100)" />
  ),
}

type AgentCouncilProps = {
  steps: AgentStep[]
  currentStep: number
}

export default function AgentCouncil({ steps }: AgentCouncilProps) {
  return (
    <Gallery hasGutter minWidths={{ default: '100%', md: '330px' }}>
      {steps.map((step) => {
        const info = agentInfo[step.role]
        const isRunning = step.status === 'running'

        return (
          <GalleryItem key={step.step}>
            <Card
              isCompact
              isSelected={isRunning}
              style={{
                borderLeft: isRunning ? '4px solid var(--pf-v6-global--primary-color--100)' : undefined,
                boxShadow: isRunning ? '0 4px 8px rgba(0, 0, 0, 0.1)' : undefined,
              }}
            >
              <CardHeader>
                <Flex
                  alignItems={{ default: 'alignItemsCenter' }}
                  spaceItems={{ default: 'spaceItemsSm' }}
                >
                  <FlexItem>
                    <span style={{ fontSize: '2rem' }}>{info.icon}</span>
                  </FlexItem>
                  <FlexItem grow={{ default: 'grow' }}>
                    <CardTitle>
                      Step {step.step}: {info.title}
                    </CardTitle>
                  </FlexItem>
                  <FlexItem>
                    <Label color={info.color as any} icon={statusIcons[step.status]}>
                      {step.status}
                    </Label>
                  </FlexItem>
                </Flex>
              </CardHeader>
              <CardBody>
                {step.status === 'running' && (
                  <div style={{ marginBottom: '12px' }}>
                    <Progress
                      value={50}
                      title="Analyzing and generating recommendations..."
                    />
                  </div>
                )}
                {step.status === 'completed' && step.output && (
                  <p className="pf-v6-u-font-size-sm" style={{ marginBottom: '12px' }}>
                    {step.output.substring(0, 150)}
                    {step.output.length > 150 && '...'}
                  </p>
                )}
                {step.completionTime && (
                  <p className="pf-v6-u-font-size-xs pf-v6-u-color-200">
                    Completed:{' '}
                    {new Date(step.completionTime).toLocaleTimeString()}
                  </p>
                )}
                {step.startTime && !step.completionTime && (
                  <p className="pf-v6-u-font-size-xs pf-v6-u-color-200">
                    Started: {new Date(step.startTime).toLocaleTimeString()}
                  </p>
                )}
              </CardBody>
            </Card>
          </GalleryItem>
        )
      })}
    </Gallery>
  )
}
