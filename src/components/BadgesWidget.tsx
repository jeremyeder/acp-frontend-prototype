import {
  Card,
  CardTitle,
  CardBody,
  Grid,
  GridItem,
  Tooltip,
  Label,
} from '@patternfly/react-core'
import {
  TrophyIcon,
  RocketIcon,
  CheckCircleIcon,
  BoltIcon,
  StarIcon,
} from '@patternfly/react-icons'

type Badge = {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  color: string
  earned: boolean
  earnedDate?: string
  progress?: number
  requirement?: number
}

const badges: Badge[] = [
  {
    id: 'first-session',
    name: 'First Session',
    description: 'Completed your first agentic session',
    icon: <RocketIcon />,
    color: 'blue',
    earned: true,
    earnedDate: '2025-10-15',
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Completed 10 sessions in one day',
    icon: <BoltIcon />,
    color: 'orange',
    earned: true,
    earnedDate: '2025-10-28',
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Achieved 100% success rate for 7 consecutive days',
    icon: <StarIcon />,
    color: 'gold',
    earned: true,
    earnedDate: '2025-11-01',
  },
  {
    id: 'marathon',
    name: 'Marathon Runner',
    description: 'Complete 100 sessions (87/100)',
    icon: <TrophyIcon />,
    color: 'purple',
    earned: false,
    progress: 87,
    requirement: 100,
  },
  {
    id: 'quality-champion',
    name: 'Quality Champion',
    description: 'Maintain 9.0+ quality score for 30 days (18/30)',
    icon: <CheckCircleIcon />,
    color: 'green',
    earned: false,
    progress: 18,
    requirement: 30,
  },
]

export default function BadgesWidget() {
  const earnedCount = badges.filter((b) => b.earned).length
  const totalCount = badges.length

  return (
    <Card isFullHeight>
      <CardTitle>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>Achievements</span>
          <Label color="blue" isCompact>
            {earnedCount}/{totalCount}
          </Label>
        </div>
      </CardTitle>
      <CardBody>
        <Grid hasGutter>
          {badges.slice(0, 4).map((badge) => (
            <GridItem key={badge.id} span={6}>
              <Tooltip content={badge.description}>
                <div
                  style={{
                    padding: '16px',
                    borderRadius: '8px',
                    backgroundColor: badge.earned ? '#f0f0f0' : '#fafafa',
                    border: badge.earned ? `2px solid var(--pf-v6-global--palette--${badge.color}-300)` : '2px dashed #d2d2d2',
                    opacity: badge.earned ? 1 : 0.6,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontSize: '32px',
                      marginBottom: '8px',
                      color: badge.earned ? `var(--pf-v6-global--palette--${badge.color}-500)` : '#d2d2d2',
                    }}
                  >
                    {badge.icon}
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
                    {badge.name}
                  </div>
                  {badge.earned && badge.earnedDate && (
                    <div style={{ fontSize: '10px', color: '#6a6e73' }}>
                      Earned {new Date(badge.earnedDate).toLocaleDateString()}
                    </div>
                  )}
                  {!badge.earned && badge.progress !== undefined && badge.requirement && (
                    <div style={{ fontSize: '10px', color: '#6a6e73', marginTop: '4px' }}>
                      {badge.progress}/{badge.requirement}
                    </div>
                  )}
                </div>
              </Tooltip>
            </GridItem>
          ))}
        </Grid>
      </CardBody>
    </Card>
  )
}
