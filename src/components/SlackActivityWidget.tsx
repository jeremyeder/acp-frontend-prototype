import { useState } from 'react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Label,
  Button,
  Modal,
  ModalVariant,
  Form,
  FormGroup,
  TextInput,
} from '@patternfly/react-core'
import { CogIcon, CommentsIcon, TimesIcon } from '@patternfly/react-icons'

type SlackMessage = {
  id: string
  channel: string
  author: string
  preview: string
  timestamp: string
  reactions: number
  replies: number
  matchedKeywords: string[]
}

const mockMessages: SlackMessage[] = [
  {
    id: '1',
    channel: '#engineering',
    author: 'Sarah Chen',
    preview: 'New OAuth implementation is ready for review. Added MFA support with TOTP and SMS backup...',
    timestamp: '2025-11-03T07:30:00Z',
    reactions: 5,
    replies: 12,
    matchedKeywords: ['oauth', 'security'],
  },
  {
    id: '2',
    channel: '#platform-core',
    author: 'Mike Johnson',
    preview: 'Performance tests show 40% improvement after the caching layer update. Ready to deploy...',
    timestamp: '2025-11-03T06:45:00Z',
    reactions: 8,
    replies: 6,
    matchedKeywords: ['performance', 'deploy'],
  },
  {
    id: '3',
    channel: '#security',
    author: 'Alex Rivera',
    preview: 'Critical: CVE-2025-1234 affects our Auth0 SDK version. Upgrade to 4.2.1 ASAP...',
    timestamp: '2025-11-03T06:15:00Z',
    reactions: 3,
    replies: 18,
    matchedKeywords: ['security', 'cve'],
  },
  {
    id: '4',
    channel: '#engineering',
    author: 'Jordan Lee',
    preview: 'GraphQL migration RFC is up for discussion. Looking for feedback on the architecture...',
    timestamp: '2025-11-03T05:20:00Z',
    reactions: 12,
    replies: 24,
    matchedKeywords: ['rfc', 'architecture'],
  },
  {
    id: '5',
    channel: '#deployments',
    author: 'Taylor Swift',
    preview: 'Production deployment scheduled for Friday 3pm. All green on staging environment...',
    timestamp: '2025-11-03T04:30:00Z',
    reactions: 4,
    replies: 3,
    matchedKeywords: ['deploy', 'production'],
  },
]

export default function SlackActivityWidget() {
  const [isConfigOpen, setIsConfigOpen] = useState(false)
  const [channels, setChannels] = useState(['#engineering', '#platform-core', '#security', '#deployments'])
  const [keywords, setKeywords] = useState(['oauth', 'security', 'deploy', 'rfc', 'performance', 'cve', 'architecture', 'production'])
  const [newChannel, setNewChannel] = useState('')
  const [newKeyword, setNewKeyword] = useState('')

  const lastLogin = '2025-11-03T04:00:00Z'

  const formatTime = (isoString: string) => {
    const now = new Date()
    const date = new Date(isoString)
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / 3600000)

    if (diffHours < 1) {
      return `${Math.floor(diffMs / 60000)}m ago`
    }
    if (diffHours < 24) {
      return `${diffHours}h ago`
    }
    return `${Math.floor(diffHours / 24)}d ago`
  }

  const addChannel = () => {
    if (newChannel && !channels.includes(newChannel)) {
      setChannels([...channels, newChannel])
      setNewChannel('')
    }
  }

  const removeChannel = (channel: string) => {
    setChannels(channels.filter((c) => c !== channel))
  }

  const addKeyword = () => {
    if (newKeyword && !keywords.includes(newKeyword.toLowerCase())) {
      setKeywords([...keywords, newKeyword.toLowerCase()])
      setNewKeyword('')
    }
  }

  const removeKeyword = (keyword: string) => {
    setKeywords(keywords.filter((k) => k !== keyword))
  }

  return (
    <>
      <Card isFullHeight>
        <CardHeader>
          <CardTitle>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CommentsIcon />
              <span>Slack Activity</span>
            </div>
          </CardTitle>
          <Button
            variant="plain"
            icon={<CogIcon />}
            onClick={() => setIsConfigOpen(true)}
            aria-label="Configure Slack activity"
          />
        </CardHeader>
        <CardBody>
          <div style={{ marginBottom: '16px', fontSize: '14px', color: '#6a6e73' }}>
            <strong>{mockMessages.length} updates</strong> since your last login ({formatTime(lastLogin)})
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {mockMessages.slice(0, 3).map((message) => (
              <div
                key={message.id}
                style={{
                  padding: '12px',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '4px',
                  borderLeft: '3px solid #06c',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '6px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <Label color="blue" isCompact>{message.channel}</Label>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{message.author}</span>
                  </div>
                  <span style={{ fontSize: '12px', color: '#6a6e73' }}>
                    {formatTime(message.timestamp)}
                  </span>
                </div>

                <div style={{ fontSize: '14px', marginBottom: '8px', lineHeight: '1.5' }}>
                  {message.preview}
                </div>

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: '#6a6e73' }}>
                    👍 {message.reactions}
                  </span>
                  <span style={{ fontSize: '12px', color: '#6a6e73' }}>
                    💬 {message.replies}
                  </span>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {message.matchedKeywords.map((keyword) => (
                      <Label key={keyword} color="grey" isCompact>
                        {keyword}
                      </Label>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      <Modal
        variant={ModalVariant.small}
        title="Configure Slack Activity"
        isOpen={isConfigOpen}
        onClose={() => setIsConfigOpen(false)}
      >
        <Form>
          <FormGroup label="Channels to monitor" fieldId="channels">
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
              {channels.map((channel) => (
                <Label key={channel} color="blue" isCompact onClose={() => removeChannel(channel)}>
                  {channel}
                </Label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <TextInput
                type="text"
                id="new-channel"
                value={newChannel}
                onChange={(_event, value) => setNewChannel(value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addChannel()
                  }
                }}
                placeholder="#channel-name"
              />
              <Button variant="secondary" onClick={addChannel}>
                Add
              </Button>
            </div>
          </FormGroup>

          <FormGroup label="Keywords to filter" fieldId="keywords" style={{ marginTop: '16px' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
              {keywords.map((keyword) => (
                <Label key={keyword} color="grey" isCompact onClose={() => removeKeyword(keyword)}>
                  {keyword}
                </Label>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <TextInput
                type="text"
                id="new-keyword"
                value={newKeyword}
                onChange={(_event, value) => setNewKeyword(value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addKeyword()
                  }
                }}
                placeholder="keyword"
              />
              <Button variant="secondary" onClick={addKeyword}>
                Add
              </Button>
            </div>
          </FormGroup>
        </Form>
      </Modal>
    </>
  )
}
