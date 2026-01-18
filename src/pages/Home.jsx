import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { modules } from '../data/modules'
import { useStore } from '../store/useStore'
import './Home.css'

function Home() {
  const { moduleProgress, getModuleEarnedCoins, getModuleMaxCoins } = useStore()
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }
  
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="home">
      <div className="home-hero">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className="hero-title">
            Добро пожаловать в <span className="text-gradient">JS Академию!</span>
          </h1>
          <p className="hero-subtitle">
            Научись программировать на JavaScript через интересные задания! 
            Решай задачи, зарабатывай монетки и получай награды! 🎮
          </p>
        </motion.div>
        
        <motion.div 
          className="hero-mascot"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
        >
          <span className="mascot-emoji">🦸‍♂️</span>
        </motion.div>
      </div>
      
      <section className="modules-section">
        <h2 className="section-title">
          <span>📚</span> Модули обучения
        </h2>
        
        <motion.div 
          className="modules-grid"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {modules.map((mod, index) => {
            const progress = moduleProgress[mod.id]
            const completedCount = progress?.completedTasks?.length || 0
            const totalTasks = mod.tasks.length
            const earnedCoins = getModuleEarnedCoins(mod.id)
            const maxCoins = getModuleMaxCoins(mod.id)
            const progressPercent = (completedCount / totalTasks) * 100
            const isCompleted = completedCount === totalTasks
            
            return (
              <motion.div key={mod.id} variants={item}>
                <Link to={`/module/${mod.id}`} className="module-card">
                  <div 
                    className="module-card-bg"
                    style={{ background: mod.gradient }}
                  />
                  <div className="module-card-content">
                    <div className="module-header">
                      <span className="module-emoji">{mod.emoji}</span>
                      {isCompleted && (
                        <span className="module-completed-badge">✅</span>
                      )}
                    </div>
                    
                    <h3 className="module-title">{mod.title}</h3>
                    <p className="module-description">{mod.description}</p>
                    
                    <div className="module-stats">
                      <div className="module-progress">
                        <div className="progress-bar">
                          <div 
                            className="progress-bar-fill" 
                            style={{ width: `${progressPercent}%` }}
                          />
                        </div>
                        <span className="progress-text">
                          {completedCount}/{totalTasks} заданий
                        </span>
                      </div>
                      
                      <div className="module-coins">
                        <span className="coin-icon">🪙</span>
                        <span>{earnedCoins}/{maxCoins}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>
      </section>
      
      <section className="tips-section">
        <h2 className="section-title">
          <span>💡</span> Советы для начинающих
        </h2>
        
        <div className="tips-grid">
          <div className="tip-card">
            <span className="tip-icon">📖</span>
            <h4>Читай теорию</h4>
            <p>Перед заданиями всегда есть теория с примерами. Изучи её внимательно!</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🔄</span>
            <h4>Не бойся ошибок</h4>
            <p>Ошибки — это нормально! Пробуй разные решения, пока не получится.</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🎯</span>
            <h4>Используй подсказки</h4>
            <p>Если застрял, посмотри подсказку. Она направит тебя в нужную сторону!</p>
          </div>
          <div className="tip-card">
            <span className="tip-icon">🏆</span>
            <h4>Собирай награды</h4>
            <p>За каждый пройденный модуль ты можешь получить классную награду!</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
