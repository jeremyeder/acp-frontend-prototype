import { useState } from 'react'
import {
  Button,
  Drawer,
  DrawerContent,
  DrawerContentBody,
  DrawerPanelContent,
  DrawerHead,
  DrawerActions,
  DrawerCloseButton,
  Title,
  TextInput,
  Card,
  CardBody,
} from '@patternfly/react-core'
import { CommentIcon } from '@patternfly/react-icons'

type Message = {
  id: string
  text: string
  sender: 'user' | 'assistant'
  timestamp: string
}

export default function LightspeedChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your Lightspeed AI assistant. I can help you with code analysis, deployment strategies, and technical questions. How can I assist you today?',
      sender: 'assistant',
      timestamp: new Date().toISOString(),
    },
  ])

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')

    // Simulate AI response after a brief delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(input),
        sender: 'assistant',
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 1000)
  }

  const getAIResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase()

    if (lowerInput.includes('rfe') || lowerInput.includes('enhancement')) {
      return 'I can help you with RFE workflows! The 7-agent council process typically takes 2-3 hours. Would you like me to analyze your current RFE or create a new one?'
    }

    if (lowerInput.includes('deploy') || lowerInput.includes('production')) {
      return 'For production deployments, I recommend using the automated CI/CD pipeline. Make sure all tests pass and security scans are clean. Would you like me to check the current deployment status?'
    }

    if (lowerInput.includes('agent') || lowerInput.includes('session')) {
      return 'I can help you understand agent sessions! Currently, you have 3 agents working in parallel on the user authentication enhancement. Would you like me to provide more details?'
    }

    if (lowerInput.includes('error') || lowerInput.includes('fail')) {
      return 'I see you\'re experiencing an issue. Let me check the latest logs and error reports. In the meantime, have you tried restarting the affected service?'
    }

    return 'I understand. As a Lightspeed AI assistant, I can help with code analysis, deployment strategies, RFE workflows, and technical questions. Could you provide more details about what you\'d like assistance with?'
  }

  const formatTime = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const panelContent = (
    <DrawerPanelContent isResizable defaultSize="400px" minSize="300px">
      <DrawerHead>
        <Title headingLevel="h2" size="xl">
          Lightspeed AI Assistant
        </Title>
        <DrawerActions>
          <DrawerCloseButton onClick={() => setIsOpen(false)} />
        </DrawerActions>
      </DrawerHead>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {messages.map((message) => (
            <div
              key={message.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: message.sender === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              <Card
                style={{
                  maxWidth: '85%',
                  backgroundColor: message.sender === 'user' ? '#06c' : '#f5f5f5',
                  color: message.sender === 'user' ? '#fff' : '#151515',
                }}
              >
                <CardBody style={{ padding: '12px' }}>
                  <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
                    {message.text}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      marginTop: '6px',
                      opacity: 0.8,
                    }}
                  >
                    {formatTime(message.timestamp)}
                  </div>
                </CardBody>
              </Card>
            </div>
          ))}
        </div>
        <div style={{ padding: '16px', borderTop: '1px solid #d2d2d2' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <TextInput
              type="text"
              value={input}
              onChange={(_event, value) => setInput(value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleSend()
              }}
              placeholder="Ask Lightspeed AI anything..."
              aria-label="Chat input"
            />
            <Button variant="primary" onClick={handleSend}>
              Send
            </Button>
          </div>
        </div>
      </div>
    </DrawerPanelContent>
  )

  return (
    <>
      <Button
        variant="primary"
        icon={<CommentIcon />}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          borderRadius: '50%',
          width: '56px',
          height: '56px',
          padding: 0,
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          zIndex: 1000,
        }}
        aria-label="Open Lightspeed chat"
      />
      <Drawer isExpanded={isOpen} position="right">
        <DrawerContent panelContent={panelContent}>
          <DrawerContentBody />
        </DrawerContent>
      </Drawer>
    </>
  )
}
