import { Routes, Route } from 'react-router-dom'

//?Pages
import { TaskList } from './pages/TaskList.tsx'
import { TaskDetails } from './pages/TaskDetails.tsx'
import { Dashboard } from './pages/Dashboard.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { TaskEdit } from './pages/TaskEdit.tsx'
//?Components
import { AppHeader } from './cmps/AppHeader.tsx'
import { AppFooter } from './cmps/AppFooter.tsx'

import './assets/styles/main.css'

function App() {
  return (
    <div className="main-container">
      <AppHeader />
      <main>
        <Routes>
          <Route path="" element={<Dashboard />} />
          <Route path="tasks" element={<TaskList />} />
          <Route path="tasks/:taskId" element={<TaskDetails />} />
          <Route path="tasks/new" element={<TaskEdit />} />
          <Route path="tasks/:taskId/edit" element={<TaskEdit />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <AppFooter />
    </div>
  )
}

export default App
