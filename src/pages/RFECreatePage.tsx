import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  PageSection,
  Title,
  Wizard,
  WizardHeader,
  WizardStep,
  Form,
  FormGroup,
  TextInput,
  TextArea,
  Card,
  CardBody,
  Grid,
  GridItem,
  Label,
  Button,
  Alert,
} from '@patternfly/react-core'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const COLORS = ['#4caf50', '#ff9800', '#2196f3']

export default function RFECreatePage() {
  const navigate = useNavigate()
  const [rfeName, setRfeName] = useState('')
  const [rfeDescription, setRfeDescription] = useState('')
  const [projectName, setProjectName] = useState('')

  // Mock data for expected effort by agent
  const effortData = [
    { name: 'PM', minutes: 15 },
    { name: 'Arch', minutes: 25 },
    { name: 'Staff', minutes: 30 },
    { name: 'PO', minutes: 12 },
    { name: 'Lead', minutes: 18 },
    { name: 'Dev', minutes: 22 },
    { name: 'Delivery', minutes: 10 },
  ]

  // Mock data for success probability
  const successData = [
    { name: 'High Confidence', value: 75 },
    { name: 'Medium Risk', value: 20 },
    { name: 'Low Risk', value: 5 },
  ]

  const handleCreate = () => {
    console.log('Creating RFE:', { rfeName, rfeDescription, projectName })
    navigate('/rfes/user-authentication-enhancement')
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Title headingLevel="h1" size="2xl">
          Create New RFE
        </Title>
        <p style={{ marginTop: '4px', color: '#6a6e73' }}>
          Launch a new Request for Enhancement and let the agent council analyze it
        </p>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        <Wizard
          header={
            <WizardHeader
              title="RFE Creation Wizard"
              description="Define your enhancement request and preview the analysis workflow"
            />
          }
          onClose={() => navigate('/')}
        >
          {/* Step 1: Basic Information */}
          <WizardStep name="Basic Info" id="basic-info">
            <Form>
              <FormGroup label="Project Name" isRequired fieldId="project-name">
                <TextInput
                  isRequired
                  type="text"
                  id="project-name"
                  name="project-name"
                  value={projectName}
                  onChange={(_event, value) => setProjectName(value)}
                  placeholder="e.g., platform-core"
                />
              </FormGroup>
              <FormGroup label="RFE Name" isRequired fieldId="rfe-name">
                <TextInput
                  isRequired
                  type="text"
                  id="rfe-name"
                  name="rfe-name"
                  value={rfeName}
                  onChange={(_event, value) => setRfeName(value)}
                  placeholder="e.g., user-authentication-enhancement"
                />
              </FormGroup>
              <FormGroup label="Description" isRequired fieldId="rfe-description">
                <TextArea
                  isRequired
                  id="rfe-description"
                  name="rfe-description"
                  value={rfeDescription}
                  onChange={(_event, value) => setRfeDescription(value)}
                  placeholder="Describe the enhancement you want to implement..."
                  rows={6}
                />
              </FormGroup>
            </Form>

            <Alert
              variant="info"
              isInline
              title="The 7-agent council will analyze this RFE"
              style={{ marginTop: '24px' }}
            >
              Your request will be reviewed by Product Manager, Architect, Staff Engineer, Product Owner,
              Team Lead, Team Member, and Delivery Owner agents.
            </Alert>
          </WizardStep>

          {/* Step 2: Expected Analysis */}
          <WizardStep name="Analysis Preview" id="analysis-preview">
            <Grid hasGutter>
              <GridItem span={12}>
                <Title headingLevel="h2" size="xl">
                  Expected Analysis Workflow
                </Title>
                <p style={{ marginTop: '8px', marginBottom: '24px', color: '#6a6e73' }}>
                  Based on similar RFEs, here's what to expect from the agent council
                </p>
              </GridItem>

              {/* Effort Distribution Chart */}
              <GridItem span={12} md={6}>
                <Card>
                  <CardBody>
                    <Title headingLevel="h3" size="lg" style={{ marginBottom: '16px' }}>
                      Expected Effort by Agent (minutes)
                    </Title>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={effortData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                        <XAxis dataKey="name" stroke="#6a6e73" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#6a6e73" style={{ fontSize: '12px' }} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#fff', border: '1px solid #d2d2d2', borderRadius: '4px' }}
                          labelStyle={{ fontWeight: 600 }}
                        />
                        <Bar dataKey="minutes" fill="#06c" />
                      </BarChart>
                    </ResponsiveContainer>
                    <div style={{ marginTop: '16px', fontSize: '14px', color: '#6a6e73' }}>
                      Total estimated time: <strong>2.2 hours</strong>
                    </div>
                  </CardBody>
                </Card>
              </GridItem>

              {/* Success Probability Chart */}
              <GridItem span={12} md={6}>
                <Card>
                  <CardBody>
                    <Title headingLevel="h3" size="lg" style={{ marginBottom: '16px' }}>
                      Success Probability
                    </Title>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={successData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {successData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardBody>
                </Card>
              </GridItem>

              {/* Agent Council Preview */}
              <GridItem span={12}>
                <Card>
                  <CardBody>
                    <Title headingLevel="h3" size="lg" style={{ marginBottom: '16px' }}>
                      Agent Council Workflow
                    </Title>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {[
                        { name: 'Product Manager', icon: '👔', color: 'blue' },
                        { name: 'Architect', icon: '🏗️', color: 'purple' },
                        { name: 'Staff Engineer', icon: '⚙️', color: 'cyan' },
                        { name: 'Product Owner', icon: '📋', color: 'green' },
                        { name: 'Team Lead', icon: '👥', color: 'orange' },
                        { name: 'Team Member', icon: '💻', color: 'gold' },
                        { name: 'Delivery Owner', icon: '🚀', color: 'red' },
                      ].map((agent, idx) => (
                        <div
                          key={agent.name}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 12px',
                            backgroundColor: '#f5f5f5',
                            borderRadius: '4px',
                            borderLeft: `4px solid var(--pf-v6-global--palette--${agent.color}-300)`,
                          }}
                        >
                          <span style={{ fontSize: '20px' }}>{agent.icon}</span>
                          <span style={{ fontSize: '14px' }}>
                            <Label isCompact>{idx + 1}</Label> {agent.name}
                          </span>
                        </div>
                      ))}
                    </div>
                    <Alert
                      variant="success"
                      isInline
                      title="Collaborative workflow"
                      style={{ marginTop: '16px' }}
                    >
                      Agents work in parallel when possible, communicating in a mesh pattern for faster analysis
                    </Alert>
                  </CardBody>
                </Card>
              </GridItem>
            </Grid>
          </WizardStep>

          {/* Step 3: Review & Create */}
          <WizardStep
            name="Review & Create"
            id="review"
            footer={{
              nextButtonText: 'Create RFE',
              onNext: handleCreate,
            }}
          >
            <Card>
              <CardBody>
                <Title headingLevel="h2" size="xl" style={{ marginBottom: '24px' }}>
                  Review Your RFE
                </Title>

                <Grid hasGutter>
                  <GridItem span={12}>
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '12px', color: '#6a6e73', marginBottom: '4px' }}>
                        Project
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: 600 }}>
                        {projectName || '(not specified)'}
                      </div>
                    </div>
                  </GridItem>

                  <GridItem span={12}>
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '12px', color: '#6a6e73', marginBottom: '4px' }}>
                        RFE Name
                      </div>
                      <div style={{ fontSize: '16px', fontWeight: 600 }}>
                        {rfeName || '(not specified)'}
                      </div>
                    </div>
                  </GridItem>

                  <GridItem span={12}>
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ fontSize: '12px', color: '#6a6e73', marginBottom: '4px' }}>
                        Description
                      </div>
                      <div
                        style={{
                          fontSize: '14px',
                          padding: '12px',
                          backgroundColor: '#f5f5f5',
                          borderRadius: '4px',
                        }}
                      >
                        {rfeDescription || '(not specified)'}
                      </div>
                    </div>
                  </GridItem>

                  <GridItem span={12}>
                    <Alert variant="info" isInline title="What happens next?">
                      <p>After you click "Create RFE", the following will happen:</p>
                      <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                        <li>The 7-agent council will be assembled</li>
                        <li>Agents will analyze your request in parallel</li>
                        <li>You'll be able to monitor progress in real-time</li>
                        <li>Results will be available for review when complete (~2.2 hours estimated)</li>
                      </ul>
                    </Alert>
                  </GridItem>
                </Grid>
              </CardBody>
            </Card>
          </WizardStep>
        </Wizard>
      </PageSection>
    </>
  )
}
