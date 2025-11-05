import {
  PageSection,
  Title,
  Card,
  CardBody,
  Gallery,
  GalleryItem,
  Label,
  Breadcrumb,
  BreadcrumbItem,
  Button,
} from '@patternfly/react-core'
import { PlusCircleIcon } from '@patternfly/react-icons'
import { useNavigate } from 'react-router-dom'

type RFE = {
  id: string
  name: string
  projectName: string
  description: string
  phase: string
  createdAt: string
}

const mockRFEs: RFE[] = [
  {
    id: '1',
    name: 'user-authentication-enhancement',
    projectName: 'platform-core',
    description: 'Enhance user authentication system with OAuth 2.0 and multi-factor authentication',
    phase: 'RUNNING',
    createdAt: '2025-11-02T08:00:00Z',
  },
  {
    id: '2',
    name: 'api-rate-limiting',
    projectName: 'api-gateway',
    description: 'Implement rate limiting for API endpoints to prevent abuse',
    phase: 'REVIEW',
    createdAt: '2025-11-01T14:30:00Z',
  },
  {
    id: '3',
    name: 'database-migration-tool',
    projectName: 'data-platform',
    description: 'Create automated tool for database schema migrations',
    phase: 'APPROVED',
    createdAt: '2025-10-31T09:15:00Z',
  },
]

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

export default function RFEsPage() {
  const navigate = useNavigate()

  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleDateString()
  }

  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Breadcrumb>
          <BreadcrumbItem to="/">Home</BreadcrumbItem>
          <BreadcrumbItem isActive>RFEs</BreadcrumbItem>
        </Breadcrumb>

        <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Title headingLevel="h1" size="2xl">
              Request for Enhancement (RFE) Workflows
            </Title>
            <p style={{ marginTop: '4px', color: '#6a6e73' }}>
              View and manage RFE workflows analyzed by the agent council
            </p>
          </div>
          <Button
            variant="primary"
            icon={<PlusCircleIcon />}
            onClick={() => navigate('/rfes/create')}
          >
            Create RFE
          </Button>
        </div>
      </PageSection>

      <PageSection style={{ paddingTop: '16px' }}>
        <Gallery hasGutter minWidths={{ default: '100%', md: '450px' }}>
          {mockRFEs.map((rfe) => (
            <GalleryItem key={rfe.id}>
              <Card
                isClickable
                onClick={() => navigate(`/rfes/${rfe.name}`)}
                style={{ cursor: 'pointer' }}
              >
                <CardBody>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '12px' }}>
                    <span style={{ fontWeight: 600, fontSize: '16px' }}>
                      {rfe.name}
                    </span>
                    <Label color={getPhaseColor(rfe.phase) as any} isCompact>
                      {rfe.phase}
                    </Label>
                  </div>

                  <div style={{ fontSize: '14px', color: '#6a6e73', marginBottom: '12px' }}>
                    {rfe.description}
                  </div>

                  <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#6a6e73' }}>
                    <div>
                      <strong>Project:</strong> {rfe.projectName}
                    </div>
                    <div>
                      <strong>Created:</strong> {formatDateTime(rfe.createdAt)}
                    </div>
                  </div>
                </CardBody>
              </Card>
            </GalleryItem>
          ))}
        </Gallery>
      </PageSection>
    </>
  )
}
