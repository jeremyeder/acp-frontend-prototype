import { useParams, useNavigate } from 'react-router-dom'
import {
  PageSection,
  Title,
  Breadcrumb,
  BreadcrumbItem,
  Card,
  CardBody,
  Label,
  Grid,
  GridItem,
  DescriptionList,
  DescriptionListGroup,
  DescriptionListTerm,
  DescriptionListDescription,
  Tabs,
  Tab,
  TabTitleText,
} from '@patternfly/react-core'
import { CheckCircleIcon } from '@patternfly/react-icons'
import { mockCompletedSessions } from '@/data/mockData'
import { useState } from 'react'

export default function SessionDetailPage() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<string | number>('overview')

  const session = mockCompletedSessions.find((s) => s.id === sessionId)

  if (!session) {
    return (
      <PageSection>
        <Title headingLevel="h1">Session not found</Title>
      </PageSection>
    )
  }

  // Mock detailed session data
  const sessionDetails = {
    ...session,
    status: 'completed',
    duration: '45m 32s',
    filesModified: 12,
    linesAdded: 324,
    linesRemoved: 87,
    commits: 3,
    branch: 'feature/api-optimization',
    pullRequest: '#1234',
    codeReviewScore: 8.9,
    messages: [
      {
        id: '1',
        sender: 'user',
        text: 'Optimize the API endpoints to reduce response time',
        timestamp: '2025-11-02T06:00:00Z',
      },
      {
        id: '2',
        sender: 'agent',
        text: 'I\'ll analyze the current API endpoints and identify bottlenecks. Starting with the database queries and caching layer.',
        timestamp: '2025-11-02T06:01:15Z',
      },
      {
        id: '3',
        sender: 'agent',
        text: 'Found several N+1 query issues in the user profile endpoint. Implementing batch loading and adding Redis caching.',
        timestamp: '2025-11-02T06:15:30Z',
      },
      {
        id: '4',
        sender: 'agent',
        text: 'Optimizations complete! Average response time reduced from 850ms to 510ms (40% improvement). All tests passing.',
        timestamp: '2025-11-02T06:45:00Z',
      },
    ],
    filesChanged: [
      { path: 'src/api/users.ts', additions: 45, deletions: 12 },
      { path: 'src/api/profiles.ts', additions: 67, deletions: 23 },
      { path: 'src/cache/redis.ts', additions: 89, deletions: 15 },
      { path: 'src/db/queries.ts', additions: 34, deletions: 18 },
      { path: 'tests/api/users.test.ts', additions: 89, deletions: 19 },
    ],
  }

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleString()
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem to="/sessions">Sessions</BreadcrumbItem>
          <BreadcrumbItem isActive>{session.name}</BreadcrumbItem>
        </Breadcrumb>

        <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <CheckCircleIcon color="var(--pf-v6-global--success-color--100)" style={{ fontSize: '32px' }} />
          <Title headingLevel="h1" size="2xl">
            {session.name}
          </Title>
          <Label color="green" isCompact>
            {sessionDetails.status}
          </Label>
        </div>

        <p style={{ marginTop: '6px', color: '#6a6e73' }}>
          {session.summary}
        </p>

        <div style={{ marginTop: '12px', display: 'flex', gap: '16px', fontSize: '14px', color: '#6a6e73' }}>
          <div>
            <strong>Project:</strong> {session.projectName}
          </div>
          <div>
            <strong>Completed:</strong> {formatTime(session.completionTime)}
          </div>
          <div>
            <strong>Duration:</strong> {sessionDetails.duration}
          </div>
        </div>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        <Tabs
          activeKey={activeTab}
          onSelect={(_, tabKey) => setActiveTab(tabKey)}
          aria-label="Session tabs"
        >
          <Tab eventKey="overview" title={<TabTitleText>Overview</TabTitleText>} />
          <Tab eventKey="conversation" title={<TabTitleText>Conversation</TabTitleText>} />
          <Tab eventKey="files" title={<TabTitleText>Files Changed</TabTitleText>} />
        </Tabs>

        <div style={{ marginTop: '16px' }}>
          {activeTab === 'overview' && (
            <Grid hasGutter>
              <GridItem span={12} md={6}>
                <Card>
                  <CardBody>
                    <Title headingLevel="h3" size="lg" style={{ marginBottom: '16px' }}>
                      Session Metrics
                    </Title>
                    <DescriptionList isCompact>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Files Modified</DescriptionListTerm>
                        <DescriptionListDescription>{sessionDetails.filesModified}</DescriptionListDescription>
                      </DescriptionListGroup>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Lines Added</DescriptionListTerm>
                        <DescriptionListDescription style={{ color: 'green' }}>
                          +{sessionDetails.linesAdded}
                        </DescriptionListDescription>
                      </DescriptionListGroup>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Lines Removed</DescriptionListTerm>
                        <DescriptionListDescription style={{ color: 'red' }}>
                          -{sessionDetails.linesRemoved}
                        </DescriptionListDescription>
                      </DescriptionListGroup>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Commits</DescriptionListTerm>
                        <DescriptionListDescription>{sessionDetails.commits}</DescriptionListDescription>
                      </DescriptionListGroup>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Code Review Score</DescriptionListTerm>
                        <DescriptionListDescription>
                          <Label color="green" isCompact>{sessionDetails.codeReviewScore}/10</Label>
                        </DescriptionListDescription>
                      </DescriptionListGroup>
                    </DescriptionList>
                  </CardBody>
                </Card>
              </GridItem>

              <GridItem span={12} md={6}>
                <Card>
                  <CardBody>
                    <Title headingLevel="h3" size="lg" style={{ marginBottom: '16px' }}>
                      Git Details
                    </Title>
                    <DescriptionList isCompact>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Branch</DescriptionListTerm>
                        <DescriptionListDescription>
                          <code>{sessionDetails.branch}</code>
                        </DescriptionListDescription>
                      </DescriptionListGroup>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Pull Request</DescriptionListTerm>
                        <DescriptionListDescription>
                          <a href="#" style={{ color: '#06c', textDecoration: 'none' }}>
                            {sessionDetails.pullRequest}
                          </a>
                        </DescriptionListDescription>
                      </DescriptionListGroup>
                      <DescriptionListGroup>
                        <DescriptionListTerm>Status</DescriptionListTerm>
                        <DescriptionListDescription>
                          <Label color="green" isCompact>Merged</Label>
                        </DescriptionListDescription>
                      </DescriptionListGroup>
                    </DescriptionList>
                  </CardBody>
                </Card>
              </GridItem>
            </Grid>
          )}

          {activeTab === 'conversation' && (
            <Card>
              <CardBody>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {sessionDetails.messages.map((message) => (
                    <div
                      key={message.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: message.sender === 'user' ? 'flex-end' : 'flex-start',
                      }}
                    >
                      <div
                        style={{
                          maxWidth: '80%',
                          padding: '12px',
                          borderRadius: '8px',
                          backgroundColor: message.sender === 'user' ? '#06c' : '#f5f5f5',
                          color: message.sender === 'user' ? '#fff' : '#151515',
                        }}
                      >
                        <div style={{ fontSize: '14px', lineHeight: '1.5', marginBottom: '6px' }}>
                          {message.text}
                        </div>
                        <div
                          style={{
                            fontSize: '11px',
                            opacity: 0.8,
                            textAlign: message.sender === 'user' ? 'right' : 'left',
                          }}
                        >
                          {formatTime(message.timestamp)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}

          {activeTab === 'files' && (
            <Card>
              <CardBody>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {sessionDetails.filesChanged.map((file, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: '12px',
                        backgroundColor: '#f5f5f5',
                        borderRadius: '4px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <code style={{ fontSize: '13px' }}>{file.path}</code>
                      <div style={{ display: 'flex', gap: '12px', fontSize: '13px' }}>
                        <span style={{ color: 'green' }}>+{file.additions}</span>
                        <span style={{ color: 'red' }}>-{file.deletions}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          )}
        </div>
      </PageSection>
    </>
  )
}
