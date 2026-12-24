import { useState } from 'react'
import './index.css'
import { slides } from './data/slides.js'
import Header from './components/Header.jsx'
import CourseBar from './components/CourseBar.jsx'
import Sidebar from './components/Sidebar.jsx'
import LessonLayout from './components/LessonLayout.jsx'

export default function App() {
  const [current, setCurrent] = useState(0)
  const [toast, setToast] = useState('')
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const navigate = (index) => setCurrent(Math.max(0, Math.min(slides.length - 1, index)))
  const showAction = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  return <div className="app-shell">
    <Header current={current} total={slides.length} onNavigate={navigate} onAction={showAction} />
    <CourseBar />
    <div className={`workspace ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <LessonLayout slide={slides[current]} current={current} onNavigate={navigate} onAction={showAction} />
      <Sidebar slides={slides} current={current} onNavigate={navigate} onAction={showAction} collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
    </div>
    {toast && <div className="toast">{toast}</div>}
  </div>
}
