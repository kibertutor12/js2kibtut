import { Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import Module from './pages/Module'
import Theory from './pages/Theory'
import Task from './pages/Task'
import Profile from './pages/Profile'
import Shop from './pages/Shop'
import { useStore } from './store/useStore'
import { useEffect } from 'react'

function App() {
  const loadProgress = useStore((state) => state.loadProgress)
  
  useEffect(() => {
    loadProgress()
  }, [loadProgress])

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="module/:moduleId" element={<Module />} />
          <Route path="module/:moduleId/theory" element={<Theory />} />
          <Route path="module/:moduleId/task/:taskId" element={<Task />} />
          <Route path="profile" element={<Profile />} />
          <Route path="shop" element={<Shop />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default App
