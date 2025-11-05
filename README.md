# Ambient Code Platform (ACP) - Frontend Prototype

This is an interactive prototype of the proposed **Ambient Code Platform** UI redesign. It demonstrates the key user experiences and visual design without requiring a backend.

## Features

### 🏠 Home Dashboard (Situational Awareness)
- **Completed Sessions Widget**: Shows sessions completed in the last 24 hours
- **Agent Activity Timeline**: Real-time stream of agent actions
- **Pending Actions**: Alert-based notifications for items needing attention
- **Productivity Insights**: Metrics and trends with visual indicators

### 🎯 RFE Workflow Detail (Hero Journey)
- **7-Agent Council Visualization**: See all 7 agents as cards with status indicators
- **Real-time Simulation**: Agents complete their work every 4 seconds (simulated)
- **Discussion Timeline**: Chat-like view of agent outputs
- **Workflow Actions**: Approve, Request Changes, or Reject RFE

### ✨ Interactive Features
- Real-time agent step progression (auto-advances every 4 seconds)
- Loading states with spinners and progress bars
- Tabbed interface for Council vs Timeline views
- Modal dialogs for workflow actions
- Responsive PatternFly 6 design
- Color-coded agent roles and statuses

## Tech Stack

- **React 18** - UI framework
- **Vite 6** - Build tool (10x faster than Webpack)
- **TypeScript** - Type safety
- **PatternFly 6** - Red Hat's design system
- **React Router 6** - Navigation

## Prerequisites

- Node.js 18+ and npm 9+

## Quick Start

### 1. Install Dependencies

```bash
cd components/acp-frontend-prototype
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will automatically open in your browser at `http://localhost:3000`.

### 3. Explore the Prototype

**Home Dashboard:**
- Navigate to `http://localhost:3000/` (default)
- See the 4 widgets: Completed Sessions, Agent Timeline, Pending Actions, Productivity Insights
- Notice the metrics, trends, and realistic data

**RFE Workflow (The Hero Journey):**
- Click "Take action →" in the Pending Actions widget
- OR navigate directly to `http://localhost:3000/rfes/user-authentication-enhancement`
- Watch the 7-agent council cards
- Observe agents completing steps every 4 seconds (simulated real-time)
- Switch between "Agent Council" and "Discussion Timeline" tabs
- When all agents complete, click "Approve RFE", "Request Changes", or "Reject RFE"

## Simulated Behaviors

### Real-Time Agent Progression
- The RFE detail page simulates agent work completing
- Every 4 seconds, the current agent completes and the next one starts
- Watch the cards light up as agents work
- Progress bars show "running" state
- Completion timestamps update in real-time

### Status Indicators
- **Pending** (grey): Agent hasn't started
- **Running** (blue, spinning icon): Agent is currently working
- **Completed** (green, checkmark): Agent finished
- **Error** (red, exclamation): Something went wrong (not in current demo)

### Phase Transitions
- **PENDING** → **RUNNING** (when first agent starts)
- **RUNNING** → **REVIEW** (when all 7 agents complete)
- **REVIEW** → User decides (Approve, Reject, Refine)

## Project Structure

```
src/
├── main.tsx                 # Entry point with PatternFly CSS
├── App.tsx                  # Router setup
├── types/
│   └── index.ts             # TypeScript type definitions
├── data/
│   └── mockData.ts          # Mock data for demonstration
├── components/
│   ├── Navigation.tsx       # Top masthead navigation
│   ├── CompletedSessionsWidget.tsx
│   ├── AgentTimelineWidget.tsx
│   ├── PendingActionsWidget.tsx
│   ├── ProductivityInsightsWidget.tsx
│   ├── AgentCouncil.tsx     # 7-agent card grid
│   ├── DiscussionTimeline.tsx  # Chat-like agent outputs
│   └── WorkflowActions.tsx  # Approve/Reject/Refine buttons
└── pages/
    ├── HomePage.tsx         # Home dashboard layout
    └── RFEDetailPage.tsx    # RFE workflow detail (hero journey)
```

## Key Differences from Current vTeam

| Aspect | Current vTeam | ACP Prototype |
|--------|--------------|---------------|
| **UI Framework** | NextJS + Shadcn | React + PatternFly 6 |
| **Design Language** | Generic | Red Hat PatternFly |
| **Updates** | Manual refresh needed | Real-time (simulated) |
| **Home Screen** | Project list | Situational awareness dashboard |
| **RFE Experience** | Basic table | 7-agent council visualization |
| **Navigation** | Confusing | Clear breadcrumbs + tabs |
| **Visual Design** | Functional | Colorful, modern, delightful |

## Customization

### Change Simulation Speed
Edit `src/pages/RFEDetailPage.tsx`:
```typescript
// Line 54: Change interval from 4000ms (4 seconds) to desired value
const timer = setInterval(() => {
  // ...agent progression logic
}, 4000) // <-- Change this value
```

### Modify Mock Data
Edit `src/data/mockData.ts`:
- Add/remove completed sessions
- Change agent activity entries
- Update productivity metrics
- Adjust pending actions

### Customize Agent Roles
Edit `src/types/index.ts` and update agent lists in:
- `src/components/AgentCouncil.tsx`
- `src/components/AgentTimelineWidget.tsx`
- `src/components/DiscussionTimeline.tsx`

## Build for Production

```bash
npm run build
```

Output will be in `dist/` directory. Serve with any static file server.

## Feedback

This is a prototype for review and feedback. It demonstrates:
- Visual design direction (PatternFly 6)
- Key user journeys (Home Dashboard, RFE Workflow)
- Real-time interaction patterns
- Component structure and navigation

**Not implemented:**
- Backend API integration
- Actual GraphQL subscriptions
- Authentication
- Project/Session management
- Full CRUD operations

## Next Steps

After reviewing this prototype:
1. Provide feedback on visual design
2. Validate the UX flow (Home → RFE → Actions)
3. Confirm PatternFly 6 components meet requirements
4. Decide whether to proceed with full implementation

See `/Users/jeder/repos/vTeam/docs/ACP_ARCHITECTURE.md` for complete implementation plan.
