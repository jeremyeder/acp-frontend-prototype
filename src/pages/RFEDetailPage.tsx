import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import {
  PageSection,
  Title,
  Grid,
  GridItem,
  Breadcrumb,
  BreadcrumbItem,
  Label,
  Tabs,
  Tab,
  TabTitleText,
  Alert,
  Card,
  CardBody,
  DescriptionList,
  DescriptionListGroup,
  DescriptionListTerm,
  DescriptionListDescription,
} from '@patternfly/react-core'
import AgentCouncil from '@/components/AgentCouncil'
import DiscussionTimeline from '@/components/DiscussionTimeline'
import WorkflowActions from '@/components/WorkflowActions'
import { mockRFE } from '@/data/mockData'
import type { RFEWorkflow, AgentStep } from '@/types'

// Define parallel agent groups for mesh-based execution
const AGENT_GROUPS = [
  [0], // PM starts first (index 0)
  [1, 2, 3], // Architect, Staff Engineer, PO run in parallel (indices 1, 2, 3)
  [4, 5], // Team Lead, Team Member run in parallel (indices 4, 5)
  [6], // Delivery Owner finalizes (index 6)
]

export default function RFEDetailPage() {
  const { rfeName } = useParams<{ rfeName: string }>()
  const [rfe, setRFE] = useState<RFEWorkflow>(mockRFE)
  const [activeTab, setActiveTab] = useState<string | number>('council')
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0)

  // Mesh-based simulation: agents work in parallel groups
  useEffect(() => {
    if (rfe.phase !== 'RUNNING') return

    const timer = setInterval(() => {
      setRFE((prev) => {
        if (currentGroupIndex >= AGENT_GROUPS.length) {
          return {
            ...prev,
            phase: 'REVIEW',
          }
        }

        const currentGroup = AGENT_GROUPS[currentGroupIndex]
        const allGroupCompleted = currentGroup.every(
          (idx) => prev.agentSteps[idx].status === 'completed'
        )

        if (allGroupCompleted) {
          // Move to next group
          setCurrentGroupIndex((prev) => prev + 1)

          if (currentGroupIndex + 1 >= AGENT_GROUPS.length) {
            return {
              ...prev,
              phase: 'REVIEW',
            }
          }

          // Start next group
          const nextGroup = AGENT_GROUPS[currentGroupIndex + 1]
          const updatedSteps = prev.agentSteps.map((step, idx) => {
            if (nextGroup.includes(idx) && step.status === 'pending') {
              return {
                ...step,
                status: 'running' as const,
                startTime: new Date().toISOString(),
              }
            }
            return step
          })

          return {
            ...prev,
            agentSteps: updatedSteps,
          }
        }

        // Update current group: randomly complete one agent
        const runningInGroup = currentGroup.filter(
          (idx) => prev.agentSteps[idx].status === 'running'
        )

        if (runningInGroup.length === 0) return prev

        const toComplete = runningInGroup[Math.floor(Math.random() * runningInGroup.length)]

        const updatedSteps = prev.agentSteps.map((step, idx) => {
          if (idx === toComplete) {
            return {
              ...step,
              status: 'completed' as const,
              completionTime: new Date().toISOString(),
              output: `Agent ${step.role} has completed their analysis and provided recommendations.`,
            }
          }
          return step
        })

        return {
          ...prev,
          agentSteps: updatedSteps,
        }
      })
    }, 3000) // Update every 3 seconds

    return () => clearInterval(timer)
  }, [rfe.phase, currentGroupIndex])

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'PENDING':
        return 'grey'
      case 'RUNNING':
        return 'blue'
      case 'REVIEW':
        return 'purple'
      case 'APPROVED':
        return 'green'
      case 'REJECTED':
        return 'red'
      default:
        return 'grey'
    }
  }

  const getRunningCount = () => {
    return rfe.agentSteps.filter((s) => s.status === 'running').length
  }

  const getCompletedCount = () => {
    return rfe.agentSteps.filter((s) => s.status === 'completed').length
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem to="/rfes">RFEs</BreadcrumbItem>
          <BreadcrumbItem isActive>{rfe.name}</BreadcrumbItem>
        </Breadcrumb>

        <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Title headingLevel="h1" size="2xl">
            {rfe.name}
          </Title>
          <Label color={getPhaseColor(rfe.phase) as any}>
            {rfe.phase}
          </Label>
        </div>

        <p style={{ marginTop: '6px', color: '#6a6e73', maxWidth: '800px' }}>
          {rfe.description}
        </p>

        <div style={{ marginTop: '12px', display: 'flex', gap: '16px', fontSize: '14px', color: '#6a6e73' }}>
          <div>
            <strong>Project:</strong> {rfe.projectName}
          </div>
          <div>
            <strong>Created:</strong> {new Date(rfe.createdAt).toLocaleString()}
          </div>
          {rfe.startTime && (
            <div>
              <strong>Started:</strong> {new Date(rfe.startTime).toLocaleString()}
            </div>
          )}
        </div>

        {rfe.phase === 'RUNNING' && (
          <Alert
            variant="info"
            isInline
            title={`Parallel execution: ${getRunningCount()} agents working • ${getCompletedCount()}/7 completed`}
            style={{ marginTop: '12px' }}
          >
            Agents collaborate in a mesh pattern, working in parallel when possible to speed up analysis.
          </Alert>
        )}
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        <Tabs
          activeKey={activeTab}
          onSelect={(_, tabKey) => setActiveTab(tabKey)}
          aria-label="RFE workflow tabs"
        >
          <Tab eventKey="council" title={<TabTitleText>Agent Council</TabTitleText>} />
          <Tab eventKey="timeline" title={<TabTitleText>Discussion Timeline</TabTitleText>} />
          <Tab eventKey="details" title={<TabTitleText>Technical Details</TabTitleText>} />
        </Tabs>

        <div style={{ marginTop: '16px' }}>
          {activeTab === 'council' && (
            <Grid hasGutter>
              <GridItem span={12}>
                <AgentCouncil steps={rfe.agentSteps} currentStep={rfe.currentStep} />
              </GridItem>
              {rfe.phase === 'REVIEW' && (
                <GridItem span={12}>
                  <WorkflowActions rfe={rfe} />
                </GridItem>
              )}
            </Grid>
          )}

          {activeTab === 'timeline' && (
            <DiscussionTimeline steps={rfe.agentSteps} />
          )}

          {activeTab === 'details' && (
            <Grid hasGutter>
              {rfe.jira && (
                <GridItem span={12} lg={6}>
                  <Card>
                    <CardBody>
                      <Title headingLevel="h3" size="lg" style={{ marginBottom: '16px' }}>
                        Jira Ticket Information
                      </Title>
                      <DescriptionList isCompact>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Ticket Key</DescriptionListTerm>
                          <DescriptionListDescription>
                            <a href={`https://jira.example.com/browse/${rfe.jira.key}`} target="_blank" rel="noopener noreferrer" style={{ color: '#06c', textDecoration: 'none' }}>
                              {rfe.jira.key}
                            </a>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Status</DescriptionListTerm>
                          <DescriptionListDescription>
                            <Label color="blue" isCompact>{rfe.jira.status}</Label>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Priority</DescriptionListTerm>
                          <DescriptionListDescription>
                            <Label color="orange" isCompact>{rfe.jira.priority}</Label>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Assignee</DescriptionListTerm>
                          <DescriptionListDescription>{rfe.jira.assignee}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Reporter</DescriptionListTerm>
                          <DescriptionListDescription>{rfe.jira.reporter}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Sprint</DescriptionListTerm>
                          <DescriptionListDescription>{rfe.jira.sprint}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Story Points</DescriptionListTerm>
                          <DescriptionListDescription>{rfe.jira.storyPoints}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Epic</DescriptionListTerm>
                          <DescriptionListDescription style={{ fontSize: '13px' }}>
                            {rfe.jira.epic}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Labels</DescriptionListTerm>
                          <DescriptionListDescription>
                            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                              {rfe.jira.labels.map((label) => (
                                <Label key={label} color="grey" isCompact>{label}</Label>
                              ))}
                            </div>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                      </DescriptionList>
                    </CardBody>
                  </Card>
                </GridItem>
              )}

              {rfe.technicalDetails && (
                <GridItem span={12} lg={6}>
                  <Card>
                    <CardBody>
                      <Title headingLevel="h3" size="lg" style={{ marginBottom: '16px' }}>
                        Technical Specifications
                      </Title>
                      <DescriptionList isCompact>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Architecture</DescriptionListTerm>
                          <DescriptionListDescription style={{ fontSize: '13px', lineHeight: '1.5' }}>
                            {rfe.technicalDetails.architecture}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Dependencies</DescriptionListTerm>
                          <DescriptionListDescription>
                            <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '13px' }}>
                              {rfe.technicalDetails.dependencies.map((dep, idx) => (
                                <li key={idx}>{dep}</li>
                              ))}
                            </ul>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Testing Strategy</DescriptionListTerm>
                          <DescriptionListDescription style={{ fontSize: '13px', lineHeight: '1.5' }}>
                            {rfe.technicalDetails.testingStrategy}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Security Considerations</DescriptionListTerm>
                          <DescriptionListDescription style={{ fontSize: '13px', lineHeight: '1.5' }}>
                            {rfe.technicalDetails.securityConsiderations}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                      </DescriptionList>
                    </CardBody>
                  </Card>
                </GridItem>
              )}
            </Grid>
          )}
        </div>
      </PageSection>
    </>
  )
}
