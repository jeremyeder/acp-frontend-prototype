import { useState } from 'react'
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
  Button,
  Progress,
  ProgressSize,
  TextArea,
  Tabs,
  Tab,
  TabTitleText,
  DescriptionList,
  DescriptionListGroup,
  DescriptionListTerm,
  DescriptionListDescription,
} from '@patternfly/react-core'
import {
  PauseCircleIcon,
  PlayCircleIcon,
  StopCircleIcon,
  PaperPlaneIcon,
} from '@patternfly/react-icons'
import { mockActiveSessions } from '@/data/mockData'

export default function ActiveSessionPage() {
  const { sessionId } = useParams<{ sessionId: string }>()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<string | number>('conversation')
  const [message, setMessage] = useState('')

  const session = mockActiveSessions.find((s) => s.id === sessionId)

  if (!session) {
    return (
      <PageSection>
        <Title headingLevel="h1">Session not found</Title>
      </PageSection>
    )
  }

  const formatTime = (isoString: string) => {
    const date = new Date(isoString)
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  }

  const phaseColors: Record<string, string> = {
    creating: 'blue',
    running: 'cyan',
    paused: 'orange',
    completed: 'green',
    error: 'red',
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      // In real app, this would send message via WebSocket
      console.log('Sending message:', message)
      setMessage('')
    }
  }

  const mockFiles = [
    { path: 'src/components/ProductList.tsx', status: 'modified', additions: 45, deletions: 12 },
    { path: 'src/hooks/useProducts.ts', status: 'created', additions: 89, deletions: 0 },
    { path: 'src/utils/memoization.ts', status: 'created', additions: 34, deletions: 0 },
  ]

  const mockLogs = [
    { timestamp: '2025-11-03T09:15:30Z', level: 'info', message: 'Session started' },
    { timestamp: '2025-11-03T09:16:00Z', level: 'info', message: 'Analyzing ProductList component' },
    { timestamp: '2025-11-03T09:20:00Z', level: 'warning', message: 'Found 3 performance bottlenecks' },
    { timestamp: '2025-11-03T09:25:00Z', level: 'info', message: 'Implementing memoization' },
    { timestamp: '2025-11-03T09:30:00Z', level: 'success', message: 'Created useProducts hook' },
  ]

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem to="/sessions">Sessions</BreadcrumbItem>
          <BreadcrumbItem isActive>{session.name}</BreadcrumbItem>
        </Breadcrumb>

        <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Title headingLevel="h1" size="2xl">
                {session.name}
              </Title>
              <Label color={phaseColors[session.phase] as any} isCompact>
                {session.phase}
              </Label>
            </div>

            <div style={{ marginTop: '8px', display: 'flex', gap: '16px', fontSize: '14px', color: '#6a6e73' }}>
              <div>
                <strong>Project:</strong> {session.projectName}
              </div>
              <div>
                <strong>Type:</strong> {session.sessionType}
              </div>
              <div>
                <strong>Started:</strong> {formatTime(session.startTime)}
              </div>
            </div>

            <div style={{ marginTop: '12px', maxWidth: '600px' }}>
              <div style={{ marginBottom: '6px', fontSize: '13px', color: '#6a6e73' }}>
                Progress: {session.progress}%
              </div>
              <Progress
                value={session.progress}
                size={ProgressSize.sm}
                aria-label="Session progress"
              />
              <div style={{ marginTop: '6px', fontSize: '13px', color: '#6a6e73' }}>
                {session.currentTask}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            {session.phase === 'running' && (
              <Button variant="secondary" icon={<PauseCircleIcon />}>
                Pause
              </Button>
            )}
            {session.phase === 'paused' && (
              <Button variant="primary" icon={<PlayCircleIcon />}>
                Resume
              </Button>
            )}
            <Button variant="danger" icon={<StopCircleIcon />}>
              Stop
            </Button>
          </div>
        </div>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        <Grid hasGutter>
          <GridItem span={12} lg={8}>
            <Card isFullHeight>
              <CardBody style={{ minHeight: '500px', display: 'flex', flexDirection: 'column' }}>
                <Title headingLevel="h2" size="lg" style={{ marginBottom: '16px' }}>
                  Conversation
                </Title>

                <div style={{ flex: 1, overflowY: 'auto', marginBottom: '16px' }}>
                  {session.messages.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                        marginBottom: '16px',
                      }}
                    >
                      <div
                        style={{
                          maxWidth: '80%',
                          padding: '12px',
                          borderRadius: '8px',
                          backgroundColor: msg.sender === 'user' ? '#06c' : '#f5f5f5',
                          color: msg.sender === 'user' ? '#fff' : '#151515',
                        }}
                      >
                        <div style={{ fontSize: '14px', lineHeight: '1.5', marginBottom: '6px' }}>
                          {msg.text}
                        </div>
                        <div
                          style={{
                            fontSize: '11px',
                            opacity: 0.8,
                            textAlign: msg.sender === 'user' ? 'right' : 'left',
                          }}
                        >
                          {formatTime(msg.timestamp)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {session.phase !== 'completed' && session.phase !== 'error' && (
                  <div style={{ borderTop: '1px solid #d2d2d2', paddingTop: '16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <TextArea
                        value={message}
                        onChange={(_event, value) => setMessage(value)}
                        placeholder="Send a message to the agent..."
                        rows={2}
                        style={{ flex: 1 }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()
                            handleSendMessage()
                          }
                        }}
                      />
                      <Button
                        variant="primary"
                        onClick={handleSendMessage}
                        isDisabled={!message.trim()}
                        icon={<PaperPlaneIcon />}
                      >
                        Send
                      </Button>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6a6e73', marginTop: '6px' }}>
                      Press Enter to send, Shift+Enter for new line
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </GridItem>

          <GridItem span={12} lg={4}>
            <Card isFullHeight>
              <CardBody>
                <Tabs
                  activeKey={activeTab}
                  onSelect={(_, tabKey) => setActiveTab(tabKey)}
                  aria-label="Session details tabs"
                  isBox
                >
                  <Tab eventKey="info" title={<TabTitleText>Info</TabTitleText>} />
                  <Tab eventKey="files" title={<TabTitleText>Files</TabTitleText>} />
                  <Tab eventKey="logs" title={<TabTitleText>Logs</TabTitleText>} />
                </Tabs>

                <div style={{ marginTop: '16px' }}>
                  {activeTab === 'info' && (
                    <div>
                      <DescriptionList isCompact>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Session ID</DescriptionListTerm>
                          <DescriptionListDescription>
                            <code style={{ fontSize: '12px' }}>{session.id}</code>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Status</DescriptionListTerm>
                          <DescriptionListDescription>
                            <Label color={phaseColors[session.phase] as any} isCompact>
                              {session.phase}
                            </Label>
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Project</DescriptionListTerm>
                          <DescriptionListDescription>{session.projectName}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Type</DescriptionListTerm>
                          <DescriptionListDescription>{session.sessionType}</DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Started</DescriptionListTerm>
                          <DescriptionListDescription>
                            {new Date(session.startTime).toLocaleString()}
                          </DescriptionListDescription>
                        </DescriptionListGroup>
                        <DescriptionListGroup>
                          <DescriptionListTerm>Progress</DescriptionListTerm>
                          <DescriptionListDescription>{session.progress}%</DescriptionListDescription>
                        </DescriptionListGroup>
                      </DescriptionList>
                    </div>
                  )}

                  {activeTab === 'files' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {mockFiles.map((file, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '8px',
                            backgroundColor: '#f5f5f5',
                            borderRadius: '4px',
                          }}
                        >
                          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>
                            {file.path}
                          </div>
                          <div style={{ display: 'flex', gap: '12px', fontSize: '12px' }}>
                            <Label color={file.status === 'created' ? 'green' : 'blue'} isCompact>
                              {file.status}
                            </Label>
                            <span style={{ color: 'green' }}>+{file.additions}</span>
                            {file.deletions > 0 && <span style={{ color: 'red' }}>-{file.deletions}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'logs' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {mockLogs.map((log, idx) => (
                        <div
                          key={idx}
                          style={{
                            padding: '8px',
                            backgroundColor: '#f5f5f5',
                            borderRadius: '4px',
                            fontSize: '12px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                            <Label
                              color={
                                log.level === 'error'
                                  ? 'red'
                                  : log.level === 'warning'
                                    ? 'orange'
                                    : log.level === 'success'
                                      ? 'green'
                                      : 'blue'
                              }
                              isCompact
                            >
                              {log.level}
                            </Label>
                            <span style={{ color: '#6a6e73' }}>{formatTime(log.timestamp)}</span>
                          </div>
                          <div>{log.message}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </PageSection>
    </>
  )
}
