import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  PageSection,
  Title,
  Breadcrumb,
  BreadcrumbItem,
  Card,
  CardBody,
  Button,
  Grid,
  GridItem,
  Label,
  Form,
  FormGroup,
  TextInput,
  TextArea,
  Select,
  SelectOption,
  SelectList,
  MenuToggle,
  MenuToggleElement,
  Radio,
  ProgressStepper,
  ProgressStep,
} from '@patternfly/react-core'
import { CheckCircleIcon } from '@patternfly/react-icons'
import { mockSessionTypes, mockSessionTemplates } from '@/data/mockData'

type WizardStep = 1 | 2 | 3 | 4

type SessionConfig = {
  sessionType: string
  template: string
  projectName: string
  repositoryUrl: string
  branch: string
  prompt: string
  model: string
  timeout: number
  interactive: boolean
}

export default function SessionCreatePage() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState<WizardStep>(1)
  const [config, setConfig] = useState<SessionConfig>({
    sessionType: '',
    template: '',
    projectName: 'platform-core',
    repositoryUrl: 'https://github.com/example/platform-core',
    branch: 'main',
    prompt: '',
    model: 'claude-3-5-sonnet',
    timeout: 3600,
    interactive: false,
  })

  const [isModelOpen, setIsModelOpen] = useState(false)

  const selectedType = mockSessionTypes.find((t) => t.id === config.sessionType)
  const availableTemplates = mockSessionTemplates.filter(
    (t) => t.sessionTypeId === config.sessionType
  )

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((currentStep + 1) as WizardStep)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as WizardStep)
    }
  }

  const handleCreate = () => {
    // In real app, this would create the session via API
    navigate('/sessions/active-1')
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return config.sessionType !== ''
      case 2:
        return config.projectName !== '' && config.repositoryUrl !== ''
      case 3:
        return config.prompt.trim() !== ''
      case 4:
        return true
      default:
        return false
    }
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem to="/sessions">Sessions</BreadcrumbItem>
          <BreadcrumbItem isActive>New Session</BreadcrumbItem>
        </Breadcrumb>

        <Title headingLevel="h1" size="2xl" style={{ marginTop: '12px' }}>
          Create New Session
        </Title>
        <p style={{ marginTop: '4px', color: '#6a6e73' }}>
          Launch an AI-powered agentic session to help with your development tasks
        </p>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        <Grid hasGutter>
          <GridItem span={12}>
            <Card>
              <CardBody>
                <ProgressStepper isCenterAligned>
                  <ProgressStep
                    variant={currentStep > 1 ? 'success' : currentStep === 1 ? 'info' : 'pending'}
                    id="step-1"
                    titleId="step-1-title"
                    aria-label="Session type step"
                  >
                    Session Type
                  </ProgressStep>
                  <ProgressStep
                    variant={currentStep > 2 ? 'success' : currentStep === 2 ? 'info' : 'pending'}
                    id="step-2"
                    titleId="step-2-title"
                    aria-label="Repository step"
                  >
                    Repository
                  </ProgressStep>
                  <ProgressStep
                    variant={currentStep > 3 ? 'success' : currentStep === 3 ? 'info' : 'pending'}
                    id="step-3"
                    titleId="step-3-title"
                    aria-label="Prompt step"
                  >
                    Prompt & Options
                  </ProgressStep>
                  <ProgressStep
                    variant={currentStep === 4 ? 'info' : 'pending'}
                    id="step-4"
                    titleId="step-4-title"
                    aria-label="Review step"
                  >
                    Review & Start
                  </ProgressStep>
                </ProgressStepper>
              </CardBody>
            </Card>
          </GridItem>

          <GridItem span={12}>
            <Card>
              <CardBody style={{ minHeight: '400px' }}>
                {currentStep === 1 && (
                  <div>
                    <Title headingLevel="h2" size="xl" style={{ marginBottom: '16px' }}>
                      Choose Session Type
                    </Title>
                    <p style={{ marginBottom: '24px', color: '#6a6e73' }}>
                      Select the type of task you want the AI agent to help with
                    </p>

                    <Grid hasGutter>
                      {mockSessionTypes.map((type) => (
                        <GridItem key={type.id} span={12} md={6}>
                          <Card
                            isSelectableRaised
                            isSelected={config.sessionType === type.id}
                            onClick={() => setConfig({ ...config, sessionType: type.id, template: '' })}
                            style={{ cursor: 'pointer' }}
                          >
                            <CardBody>
                              <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                                <div style={{ fontSize: '32px', flexShrink: 0 }}>{type.icon}</div>
                                <div style={{ flex: 1 }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '16px', fontWeight: 600 }}>
                                      {type.name}
                                    </span>
                                    <Label color={type.color as any} isCompact>
                                      {type.color}
                                    </Label>
                                  </div>
                                  <p style={{ fontSize: '14px', color: '#6a6e73', marginBottom: '8px' }}>
                                    {type.description}
                                  </p>
                                  <div style={{ fontSize: '12px', color: '#6a6e73' }}>
                                    Examples: {type.examples.slice(0, 2).join(', ')}
                                  </div>
                                </div>
                              </div>
                            </CardBody>
                          </Card>
                        </GridItem>
                      ))}
                    </Grid>

                    {selectedType && availableTemplates.length > 0 && (
                      <div style={{ marginTop: '24px' }}>
                        <Title headingLevel="h3" size="lg" style={{ marginBottom: '12px' }}>
                          Optional: Use a Template
                        </Title>
                        <Grid hasGutter>
                          {availableTemplates.map((template) => (
                            <GridItem key={template.id} span={12} md={6}>
                              <Card
                                isSelectableRaised
                                isSelected={config.template === template.id}
                                onClick={() => setConfig({ ...config, template: template.id })}
                                style={{ cursor: 'pointer' }}
                              >
                                <CardBody>
                                  <div style={{ fontWeight: 600, marginBottom: '6px' }}>
                                    {template.name}
                                  </div>
                                  <div style={{ fontSize: '13px', color: '#6a6e73' }}>
                                    {template.description}
                                  </div>
                                </CardBody>
                              </Card>
                            </GridItem>
                          ))}
                        </Grid>
                      </div>
                    )}
                  </div>
                )}

                {currentStep === 2 && (
                  <div>
                    <Title headingLevel="h2" size="xl" style={{ marginBottom: '16px' }}>
                      Repository Configuration
                    </Title>
                    <p style={{ marginBottom: '24px', color: '#6a6e73' }}>
                      Configure the project and repository for this session
                    </p>

                    <Form>
                      <FormGroup label="Project Name" isRequired fieldId="project-name">
                        <TextInput
                          isRequired
                          type="text"
                          id="project-name"
                          value={config.projectName}
                          onChange={(_event, value) => setConfig({ ...config, projectName: value })}
                        />
                      </FormGroup>

                      <FormGroup label="Repository URL" isRequired fieldId="repo-url">
                        <TextInput
                          isRequired
                          type="text"
                          id="repo-url"
                          value={config.repositoryUrl}
                          onChange={(_event, value) => setConfig({ ...config, repositoryUrl: value })}
                          placeholder="https://github.com/username/repository"
                        />
                      </FormGroup>

                      <FormGroup label="Branch" isRequired fieldId="branch">
                        <TextInput
                          isRequired
                          type="text"
                          id="branch"
                          value={config.branch}
                          onChange={(_event, value) => setConfig({ ...config, branch: value })}
                          placeholder="main"
                        />
                      </FormGroup>
                    </Form>
                  </div>
                )}

                {currentStep === 3 && (
                  <div>
                    <Title headingLevel="h2" size="xl" style={{ marginBottom: '16px' }}>
                      Prompt & Options
                    </Title>
                    <p style={{ marginBottom: '24px', color: '#6a6e73' }}>
                      Describe your task and configure session options
                    </p>

                    <Form>
                      <FormGroup label="Task Description" isRequired fieldId="prompt">
                        <TextArea
                          isRequired
                          id="prompt"
                          value={config.prompt}
                          onChange={(_event, value) => setConfig({ ...config, prompt: value })}
                          rows={8}
                          placeholder="Describe what you want the AI agent to do..."
                        />
                        <div style={{ fontSize: '12px', color: '#6a6e73', marginTop: '6px' }}>
                          Be specific about what you want to accomplish. Include any relevant context or requirements.
                        </div>
                      </FormGroup>

                      <FormGroup label="Model" fieldId="model">
                        <Select
                          id="model-select"
                          isOpen={isModelOpen}
                          selected={config.model}
                          onSelect={(_event, value) => {
                            setConfig({ ...config, model: value as string })
                            setIsModelOpen(false)
                          }}
                          onOpenChange={(isOpen) => setIsModelOpen(isOpen)}
                          toggle={(toggleRef: React.Ref<MenuToggleElement>) => (
                            <MenuToggle ref={toggleRef} onClick={() => setIsModelOpen(!isModelOpen)}>
                              {config.model}
                            </MenuToggle>
                          )}
                        >
                          <SelectList>
                            <SelectOption value="claude-3-5-sonnet">Claude 3.5 Sonnet</SelectOption>
                            <SelectOption value="claude-3-opus">Claude 3 Opus</SelectOption>
                            <SelectOption value="claude-3-haiku">Claude 3 Haiku</SelectOption>
                          </SelectList>
                        </Select>
                      </FormGroup>

                      <FormGroup label="Timeout (seconds)" fieldId="timeout">
                        <TextInput
                          type="number"
                          id="timeout"
                          value={config.timeout}
                          onChange={(_event, value) => setConfig({ ...config, timeout: parseInt(value) || 3600 })}
                        />
                      </FormGroup>

                      <FormGroup label="Session Mode" fieldId="interactive">
                        <Radio
                          id="batch-mode"
                          name="session-mode"
                          label="Batch (Single execution)"
                          description="Agent runs once and completes the task"
                          isChecked={!config.interactive}
                          onChange={() => setConfig({ ...config, interactive: false })}
                        />
                        <Radio
                          id="interactive-mode"
                          name="session-mode"
                          label="Interactive (Back-and-forth)"
                          description="Agent can ask questions and collaborate with you"
                          isChecked={config.interactive}
                          onChange={() => setConfig({ ...config, interactive: true })}
                          style={{ marginTop: '12px' }}
                        />
                      </FormGroup>
                    </Form>
                  </div>
                )}

                {currentStep === 4 && (
                  <div>
                    <Title headingLevel="h2" size="xl" style={{ marginBottom: '16px' }}>
                      Review & Start
                    </Title>
                    <p style={{ marginBottom: '24px', color: '#6a6e73' }}>
                      Review your session configuration before launching
                    </p>

                    <Grid hasGutter>
                      <GridItem span={12} md={6}>
                        <Card>
                          <CardBody>
                            <Title headingLevel="h3" size="lg" style={{ marginBottom: '12px' }}>
                              Session Details
                            </Title>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                              <div>
                                <div style={{ fontSize: '12px', fontWeight: 600, color: '#6a6e73' }}>Type</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                                  <span>{selectedType?.icon}</span>
                                  <span>{selectedType?.name}</span>
                                </div>
                              </div>
                              {config.template && (
                                <div>
                                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#6a6e73' }}>Template</div>
                                  <div style={{ marginTop: '4px' }}>
                                    {mockSessionTemplates.find((t) => t.id === config.template)?.name}
                                  </div>
                                </div>
                              )}
                              <div>
                                <div style={{ fontSize: '12px', fontWeight: 600, color: '#6a6e73' }}>Mode</div>
                                <div style={{ marginTop: '4px' }}>
                                  {config.interactive ? 'Interactive' : 'Batch'}
                                </div>
                              </div>
                              <div>
                                <div style={{ fontSize: '12px', fontWeight: 600, color: '#6a6e73' }}>Model</div>
                                <div style={{ marginTop: '4px' }}>{config.model}</div>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      </GridItem>

                      <GridItem span={12} md={6}>
                        <Card>
                          <CardBody>
                            <Title headingLevel="h3" size="lg" style={{ marginBottom: '12px' }}>
                              Repository
                            </Title>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                              <div>
                                <div style={{ fontSize: '12px', fontWeight: 600, color: '#6a6e73' }}>Project</div>
                                <div style={{ marginTop: '4px' }}>{config.projectName}</div>
                              </div>
                              <div>
                                <div style={{ fontSize: '12px', fontWeight: 600, color: '#6a6e73' }}>Repository</div>
                                <div style={{ marginTop: '4px', fontSize: '13px', wordBreak: 'break-all' }}>
                                  {config.repositoryUrl}
                                </div>
                              </div>
                              <div>
                                <div style={{ fontSize: '12px', fontWeight: 600, color: '#6a6e73' }}>Branch</div>
                                <div style={{ marginTop: '4px' }}>{config.branch}</div>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      </GridItem>

                      <GridItem span={12}>
                        <Card>
                          <CardBody>
                            <Title headingLevel="h3" size="lg" style={{ marginBottom: '12px' }}>
                              Task Description
                            </Title>
                            <div
                              style={{
                                padding: '12px',
                                backgroundColor: '#f5f5f5',
                                borderRadius: '4px',
                                fontSize: '14px',
                                lineHeight: '1.5',
                                whiteSpace: 'pre-wrap',
                              }}
                            >
                              {config.prompt}
                            </div>
                          </CardBody>
                        </Card>
                      </GridItem>
                    </Grid>
                  </div>
                )}
              </CardBody>
            </Card>
          </GridItem>

          <GridItem span={12}>
            <Card>
              <CardBody>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    {currentStep > 1 && (
                      <Button variant="secondary" onClick={handleBack}>
                        Back
                      </Button>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <Button variant="link" onClick={() => navigate('/sessions')}>
                      Cancel
                    </Button>
                    {currentStep < 4 ? (
                      <Button variant="primary" onClick={handleNext} isDisabled={!canProceed()}>
                        Next
                      </Button>
                    ) : (
                      <Button variant="primary" onClick={handleCreate}>
                        <CheckCircleIcon style={{ marginRight: '6px' }} />
                        Create Session
                      </Button>
                    )}
                  </div>
                </div>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </PageSection>
    </>
  )
}
