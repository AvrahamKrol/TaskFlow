import { Routes, Route } from 'react-router-dom'

import { AppHeader } from './cmps/AppHeader.tsx'
import { Dashboard } from './pages/Dashboard.tsx'
import { TaskDetails } from './pages/TaskDetails.tsx'
import { TaskList } from './pages/TaskList.tsx'

import './assets/styles/main.css'
import { NotFound } from './pages/NotFound.tsx'
import { TaskEdit } from './pages/TaskEdit.tsx'
import { AppFooter } from './cmps/AppFooter.tsx'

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
