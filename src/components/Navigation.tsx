import { Masthead, MastheadMain, MastheadBrand, MastheadContent, Button } from '@patternfly/react-core'
import { PlusCircleIcon, MoonIcon, SunIcon } from '@patternfly/react-icons'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@/contexts/ThemeContext'

export default function Navigation() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  return (
    <Masthead>
      <MastheadMain>
        <MastheadBrand onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '24px' }}>🤖</span>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 600, color: '#151515' }}>
                Ambient Code Platform
              </div>
              <div style={{ fontSize: '12px', color: '#6a6e73' }}>
                AI-Powered Development Automation
              </div>
            </div>
          </div>
        </MastheadBrand>
      </MastheadMain>
      <MastheadContent>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <Button
            variant="plain"
            icon={theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          />
          <Button
            variant="secondary"
            icon={<PlusCircleIcon />}
            onClick={() => navigate('/sessions/create')}
          >
            New Session
          </Button>
          <Button
            variant="primary"
            icon={<PlusCircleIcon />}
            onClick={() => navigate('/rfes/create')}
          >
            Create RFE
          </Button>
        </div>
      </MastheadContent>
    </Masthead>
  )
}
