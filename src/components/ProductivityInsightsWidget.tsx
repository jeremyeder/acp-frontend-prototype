import {
  Card,
  CardTitle,
  CardBody,
  Grid,
  GridItem,
  Flex,
  FlexItem,
  Label,
} from '@patternfly/react-core'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { TrendUpIcon, TrendDownIcon } from '@patternfly/react-icons'

type Metric = {
  label: string
  value: string
  trend: 'up' | 'down'
  change: string
  color: string
}

const metrics: Metric[] = [
  { label: 'Sessions Completed', value: '47', trend: 'up', change: '+12%', color: 'blue' },
  { label: 'Avg. Completion Time', value: '8.3m', trend: 'down', change: '-15%', color: 'green' },
  { label: 'Success Rate', value: '94%', trend: 'up', change: '+3%', color: 'purple' },
  { label: 'Code Quality Score', value: '8.7/10', trend: 'up', change: '+0.4', color: 'cyan' },
  { label: 'Agent Efficiency', value: '89%', trend: 'up', change: '+7%', color: 'orange' },
]

// Mock data for the last 7 days
const weeklyData = [
  { name: 'Mon', sessions: 5, quality: 8.2 },
  { name: 'Tue', sessions: 8, quality: 8.4 },
  { name: 'Wed', sessions: 6, quality: 8.3 },
  { name: 'Thu', sessions: 9, quality: 8.6 },
  { name: 'Fri', sessions: 7, quality: 8.5 },
  { name: 'Sat', sessions: 6, quality: 8.8 },
  { name: 'Sun', sessions: 6, quality: 8.7 },
]

export default function ProductivityInsightsWidget() {
  return (
    <Card isFullHeight>
      <CardTitle>Productivity Insights</CardTitle>
      <CardBody>
        <Grid hasGutter>
          {/* Metrics Cards */}
          {metrics.map((metric) => (
            <GridItem key={metric.label} span={6} sm={4}>
              <div
                style={{
                  padding: '12px',
                  backgroundColor: '#f5f5f5',
                  borderRadius: '4px',
                  borderLeft: `4px solid var(--pf-v6-global--palette--${metric.color}-200)`,
                }}
              >
                <div style={{ fontSize: '12px', color: '#6a6e73', marginBottom: '4px' }}>
                  {metric.label}
                </div>
                <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsSm' }}>
                  <FlexItem>
                    <div style={{ fontSize: '20px', fontWeight: 600 }}>{metric.value}</div>
                  </FlexItem>
                  <FlexItem>
                    <Label
                      color={metric.trend === 'up' ? 'green' : 'blue'}
                      icon={metric.trend === 'up' ? <TrendUpIcon /> : <TrendDownIcon />}
                      isCompact
                    >
                      {metric.change}
                    </Label>
                  </FlexItem>
                </Flex>
              </div>
            </GridItem>
          ))}

          {/* Sessions Trend Chart */}
          <GridItem span={12} sm={6}>
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>
                Daily Sessions (Last 7 Days)
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06c" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06c" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" stroke="#6a6e73" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6a6e73" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #d2d2d2', borderRadius: '4px' }}
                    labelStyle={{ fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="sessions" stroke="#06c" fillOpacity={1} fill="url(#colorSessions)" />
                  <Line type="monotone" dataKey="sessions" stroke="#06c" strokeWidth={2} dot={{ fill: '#06c', r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GridItem>

          {/* Quality Trend Chart */}
          <GridItem span={12} sm={6}>
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '8px' }}>
                Code Quality Score Trend
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" stroke="#6a6e73" style={{ fontSize: '12px' }} />
                  <YAxis domain={[7, 10]} stroke="#6a6e73" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #d2d2d2', borderRadius: '4px' }}
                    labelStyle={{ fontWeight: 600 }}
                    formatter={(value: number) => value.toFixed(1)}
                  />
                  <Line
                    type="monotone"
                    dataKey="quality"
                    stroke="#6a1b9a"
                    strokeWidth={2}
                    dot={{ fill: '#6a1b9a', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GridItem>
        </Grid>
      </CardBody>
    </Card>
  )
}
