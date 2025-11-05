import {
  PageSection,
  Title,
  Grid,
  GridItem,
} from '@patternfly/react-core'
import CompletedSessionsWidget from '@/components/CompletedSessionsWidget'
import AgentTimelineWidget from '@/components/AgentTimelineWidget'
import PendingActionsWidget from '@/components/PendingActionsWidget'
import ProductivityInsightsWidget from '@/components/ProductivityInsightsWidget'
import BadgesWidget from '@/components/BadgesWidget'
import LeaderboardWidget from '@/components/LeaderboardWidget'
import SlackActivityWidget from '@/components/SlackActivityWidget'

export default function HomePage() {
  return (
    <>
      <PageSection variant="light" style={{ paddingTop: '12px', paddingBottom: '12px' }}>
        <Title headingLevel="h1" size="2xl" style={{ marginBottom: '4px' }}>
          Good morning! Here's what happened overnight
        </Title>
        <p style={{ marginTop: '4px', color: '#6a6e73' }}>
          Your AI agents have been busy. Here's a summary of their work.
        </p>
      </PageSection>

      <PageSection style={{ paddingTop: '12px' }}>
        <Grid hasGutter style={{ gap: '12px' }}>
          {/* Row 0: Badges + Leaderboard */}
          <GridItem span={12} md={6}>
            <BadgesWidget />
          </GridItem>
          <GridItem span={12} md={6}>
            <LeaderboardWidget />
          </GridItem>

          {/* Row 1: Agent Activity + Pending Actions */}
          <GridItem span={12} md={6}>
            <AgentTimelineWidget />
          </GridItem>
          <GridItem span={12} md={6}>
            <PendingActionsWidget />
          </GridItem>

          {/* Row 2: Completed Sessions + Productivity Insights */}
          <GridItem span={12} md={6}>
            <CompletedSessionsWidget />
          </GridItem>
          <GridItem span={12} md={6}>
            <ProductivityInsightsWidget />
          </GridItem>

          {/* Row 3: Slack Activity (full width) */}
          <GridItem span={12}>
            <SlackActivityWidget />
          </GridItem>
        </Grid>
      </PageSection>
    </>
  )
}
