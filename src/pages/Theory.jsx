import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { modules } from '../data/modules'
import { useStore } from '../store/useStore'
import './Theory.css'

function Theory() {
  const { moduleId } = useParams()
  const navigate = useNavigate()
  const { markTheoryRead, moduleProgress } = useStore()
  
  const mod = modules.find(m => m.id === moduleId)
  
  if (!mod) {
    return (
      <div className="not-found">
        <h2>Модуль не найден 😢</h2>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          На главную
        </button>
      </div>
    )
  }
  
  const { theory } = mod
  const theoryRead = moduleProgress[moduleId]?.theoryRead
  
  const handleComplete = () => {
    markTheoryRead(moduleId)
    navigate(`/module/${moduleId}`)
  }
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  }
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="theory-page">
      <button onClick={() => navigate(`/module/${moduleId}`)} className="back-btn">
        <span>←</span> К модулю
      </button>
      
      <motion.div 
        className="theory-container"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="theory-header">
          <span className="theory-emoji">{mod.emoji}</span>
          <h1 className="theory-title">{theory.title}</h1>
        </motion.div>
        
        {theory.sections.map((section, index) => (
          <motion.section 
            key={index} 
            variants={item}
            className="theory-section-block"
          >
            <h2 className="theory-section-title">
              <span className="section-number">{index + 1}</span>
              {section.title}
            </h2>
            
            <div className="theory-content">
              {section.content.split('\n\n').map((paragraph, i) => (
                <p key={i} dangerouslySetInnerHTML={{ 
                  __html: paragraph
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\n/g, '<br/>')
                }} />
              ))}
            </div>
            
            {section.code && (
              <div className="theory-code-block">
                <div className="code-header">
                  <span className="code-dots">
                    <span></span><span></span><span></span>
                  </span>
                  <span className="code-label">JavaScript</span>
                </div>
                <pre className="code-content">
                  <code>{section.code}</code>
                </pre>
              </div>
            )}
          </motion.section>
        ))}
        
        <motion.div variants={item} className="theory-footer">
          <div className="theory-complete-card">
            <span className="complete-emoji">🎉</span>
            <div className="complete-text">
              <h3>
                {theoryRead 
                  ? 'Ты уже изучил эту теорию!' 
                  : 'Отлично! Теория изучена!'
                }
              </h3>
              <p>Теперь можно приступать к заданиям!</p>
            </div>
            <button 
              onClick={handleComplete} 
              className="btn btn-success"
            >
              {theoryRead ? 'К заданиям' : 'Понятно! →'}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Theory
