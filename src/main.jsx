import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/tokens.css'
import './styles/fonts.css'
import './styles/global.css'

import App from './App.jsx'

const root = document.getElementById('root')

createRoot(root).render(
  <StrictMode>
    <App caseId={root.dataset.caseId} />
  </StrictMode>,
)
