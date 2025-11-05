import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Page } from '@patternfly/react-core'
import HomePage from './pages/HomePage'
import RFEDetailPage from './pages/RFEDetailPage'
import RFECreatePage from './pages/RFECreatePage'
import RFEsPage from './pages/RFEsPage'
import SessionsPage from './pages/SessionsPage'
import SessionDetailPage from './pages/SessionDetailPage'
import SessionCreatePage from './pages/SessionCreatePage'
import ActiveSessionPage from './pages/ActiveSessionPage'
import TimelinePage from './pages/TimelinePage'
import NotificationsPage from './pages/NotificationsPage'
import Navigation from './components/Navigation'
import LightspeedChat from './components/LightspeedChat'
import { ThemeProvider } from './contexts/ThemeContext'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Page
          header={<Navigation />}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sessions" element={<SessionsPage />} />
            <Route path="/sessions/create" element={<SessionCreatePage />} />
            <Route path="/sessions/:sessionId" element={<ActiveSessionPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/rfes" element={<RFEsPage />} />
            <Route path="/rfes/create" element={<RFECreatePage />} />
            <Route path="/rfes/:rfeName" element={<RFEDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <LightspeedChat />
        </Page>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
