import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { modules } from '../data/modules'
import { useStore } from '../store/useStore'
import './Module.css'

function Module() {
  const { moduleId } = useParams()
  const navigate = useNavigate()
  const { moduleProgress, isTaskCompleted, isTaskUnlocked, isAdmin } = useStore()
  
  const mod = modules.find(m => m.id === moduleId)
  
  if (!mod) {
    return (
      <div className="not-found">
        <h2>Модуль не найден 😢</h2>
        <Link to="/" className="btn btn-primary">На главную</Link>
      </div>
    )
  }
  
  const progress = moduleProgress[moduleId]
  const theoryRead = progress?.theoryRead || isAdmin
  
  const levelNames = {
    1: { name: 'Базовый', color: '#22c55e', emoji: '🌱' },
    2: { name: 'Средний', color: '#f59e0b', emoji: '🌿' },
    3: { name: 'Продвинутый', color: '#ef4444', emoji: '🌳' }
  }
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  }
  
  const item = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  }

  return (
    <div className="module-page">
      <button onClick={() => navigate('/')} className="back-btn">
        <span>←</span> Назад
      </button>
      
      <div className="module-header" style={{ background: mod.gradient }}>
        <div className="module-header-content">
          <span className="module-big-emoji">{mod.emoji}</span>
          <div>
            <h1 className="module-page-title">{mod.title}</h1>
            <p className="module-page-desc">{mod.description}</p>
          </div>
        </div>
      </div>
      
      <div className="module-content">
        {/* Теория */}
        <section className="theory-section">
          <h2 className="section-header">
            <span>📖</span> Теория
          </h2>
          
          <Link 
            to={`/module/${moduleId}/theory`}
            className={`theory-card ${theoryRead ? 'completed' : ''}`}
          >
            <div className="theory-card-icon">
              {theoryRead ? '✅' : '📚'}
            </div>
            <div className="theory-card-content">
              <h3>{mod.theory.title}</h3>
              <p>
                {theoryRead 
                  ? 'Теория изучена! Можешь перечитать в любое время.'
                  : 'Прочитай теорию перед выполнением заданий!'}
              </p>
            </div>
            <span className="theory-card-arrow">→</span>
          </Link>
        </section>
        
        {/* Задания */}
        <section className="tasks-section">
          <h2 className="section-header">
            <span>🎯</span> Задания
          </h2>
          
          {!theoryRead && !isAdmin && (
            <div className="tasks-locked-message">
              <span>🔒</span>
              <p>Сначала изучи теорию, чтобы разблокировать задания!</p>
            </div>
          )}
          
          <motion.div 
            className="tasks-list"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {mod.tasks.map((task, index) => {
              const completed = isTaskCompleted(moduleId, task.id)
              const unlocked = isTaskUnlocked(moduleId, task.id)
              const levelInfo = levelNames[task.level]
              
              return (
                <motion.div key={task.id} variants={item}>
                  <Link 
                    to={unlocked ? `/module/${moduleId}/task/${task.id}` : '#'}
                    className={`task-card ${completed ? 'completed' : ''} ${!unlocked ? 'locked' : ''}`}
                    onClick={(e) => !unlocked && e.preventDefault()}
                  >
                    <div className="task-number">
                      {completed ? '✓' : (unlocked ? index + 1 : '🔒')}
                    </div>
                    
                    <div className="task-info">
                      <div className="task-title-row">
                        <h3 className="task-title">{task.title}</h3>
                        <div 
                          className="task-level-badge"
                          style={{ background: levelInfo.color }}
                        >
                          <span>{levelInfo.emoji}</span>
                          <span>{levelInfo.name}</span>
                        </div>
                      </div>
                      <p className="task-preview">
                        {task.description.slice(0, 80)}...
                      </p>
                    </div>
                    
                    <div className="task-reward">
                      <span className="coin-icon">🪙</span>
                      <span>{task.coins}</span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>
        </section>
      </div>
    </div>
  )
}

export default Module
