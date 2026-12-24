import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

import { BrowserRouter as Router } from 'react-router-dom'
import { TasksProvider } from './context/TaskProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <TasksProvider>
        <App />
      </TasksProvider>
    </Router>
  </StrictMode>,
)
