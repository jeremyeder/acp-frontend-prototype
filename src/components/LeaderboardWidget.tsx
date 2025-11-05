import {
  Card,
  CardTitle,
  CardBody,
  Label,
} from '@patternfly/react-core'
import { TrophyIcon, TrendUpIcon } from '@patternfly/react-icons'

type LeaderboardEntry = {
  rank: number
  name: string
  sessionsCompleted: number
  qualityScore: number
  trend: 'up' | 'down' | 'same'
  rankChange: number
}

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, name: 'You', sessionsCompleted: 47, qualityScore: 8.7, trend: 'up', rankChange: 2 },
  { rank: 2, name: 'Sarah Chen', sessionsCompleted: 45, qualityScore: 9.1, trend: 'same', rankChange: 0 },
  { rank: 3, name: 'Mike Johnson', sessionsCompleted: 42, qualityScore: 8.9, trend: 'down', rankChange: -1 },
  { rank: 4, name: 'Emily Rodriguez', sessionsCompleted: 39, qualityScore: 8.5, trend: 'up', rankChange: 3 },
  { rank: 5, name: 'David Kim', sessionsCompleted: 38, qualityScore: 8.8, trend: 'down', rankChange: -2 },
]

export default function LeaderboardWidget() {
  return (
    <Card isFullHeight>
      <CardTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrophyIcon />
          <span>Leaderboard</span>
          <Label color="purple" isCompact>
            This Week
          </Label>
        </div>
      </CardTitle>
      <CardBody>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {leaderboardData.slice(0, 4).map((entry) => {
            const isCurrentUser = entry.name === 'You'
            const medalColors = ['#FFD700', '#C0C0C0', '#CD7F32'] // Gold, Silver, Bronze
            const medalColor = entry.rank <= 3 ? medalColors[entry.rank - 1] : 'transparent'

            return (
              <div
                key={entry.rank}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px',
                  borderRadius: '4px',
                  backgroundColor: isCurrentUser ? '#e7f1fa' : '#f5f5f5',
                  border: isCurrentUser ? '2px solid var(--pf-v6-global--primary-color--100)' : '1px solid #d2d2d2',
                }}
              >
                {/* Rank */}
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: medalColor || '#e0e0e0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '16px',
                    color: entry.rank <= 3 ? '#fff' : '#6a6e73',
                    marginRight: '12px',
                    flexShrink: 0,
                  }}
                >
                  {entry.rank}
                </div>

                {/* User Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '2px' }}>
                    {entry.name}
                    {isCurrentUser && (
                      <Label color="blue" isCompact style={{ marginLeft: '8px' }}>
                        You
                      </Label>
                    )}
                  </div>
                  <div style={{ fontSize: '12px', color: '#6a6e73' }}>
                    {entry.sessionsCompleted} sessions • Quality: {entry.qualityScore}/10
                  </div>
                </div>

                {/* Trend Indicator */}
                <div style={{ flexShrink: 0 }}>
                  {entry.trend === 'up' && (
                    <Label color="green" icon={<TrendUpIcon />} isCompact>
                      +{entry.rankChange}
                    </Label>
                  )}
                  {entry.trend === 'down' && (
                    <Label color="red" isCompact>
                      {entry.rankChange}
                    </Label>
                  )}
                  {entry.trend === 'same' && (
                    <Label color="grey" isCompact>
                      —
                    </Label>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div
          style={{
            marginTop: '16px',
            padding: '12px',
            backgroundColor: '#fff3cd',
            borderRadius: '4px',
            border: '1px solid #ffc107',
            fontSize: '12px',
            textAlign: 'center',
          }}
        >
          🔥 You're only 2 sessions away from 1st place!
        </div>
      </CardBody>
    </Card>
  )
}
