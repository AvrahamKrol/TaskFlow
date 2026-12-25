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
    <section className="grid min-h-dvh min-w-0 grid-cols-[var(--gutter)_minmax(0,1400px)_var(--gutter)] grid-rows-[auto_1fr_auto]">
      <AppHeader />

      <main className="col-span-full grid grid-cols-subgrid content-start">
        <div className="col-start-2">
          <Routes>
            <Route path="" element={<Dashboard />} />
            <Route path="tasks" element={<TaskList />} />
            <Route path="tasks/:taskId" element={<TaskDetails />} />
            <Route path="tasks/new" element={<TaskEdit />} />
            <Route path="tasks/:taskId/edit" element={<TaskEdit />} />
            <Route path="/404" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>

      <AppFooter />
    </section>
  )
}

export default App
