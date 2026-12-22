import { Routes, Route, Navigate } from 'react-router'

import { AppHeader } from './cmps/AppHeader.tsx'
import { Dashboard } from './pages/Dashboard.tsx'
import { TaskDetails } from './pages/TaskDetails.tsx'
import { TaskList } from './pages/TaskList.tsx'

import './assets/styles/main.css'
import { NotFound } from './pages/NotFound.tsx'
import { TaskEdit } from './pages/TaskEdit.tsx'
import { AppFooter } from './cmps/AppFooter.tsx'

function App() {
  ;<div className="main-container">
    <AppHeader />
    <main>
      <Routes>
        <Route path="" element={<Dashboard />} />
        <Route path="task" element={<TaskList />} />
        <Route path="task/:taskId" element={<TaskDetails />} />
        <Route path="task/add" element={<TaskEdit />} />
        <Route path="task/:taskId/edit" element={<TaskEdit />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <AppFooter />
  </div>
}

export default App
