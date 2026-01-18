import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import './SuccessModal.css'

function SuccessModal({ coins, nextTask, moduleId, onClose }) {
  useEffect(() => {
    // Запускаем конфетти
    const duration = 2000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#6366f1', '#a855f7', '#22c55e', '#fbbf24']
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#6366f1', '#a855f7', '#22c55e', '#fbbf24']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    
    frame()
  }, [])

  const messages = [
    'Отлично! 🎉',
    'Молодец! 🌟',
    'Супер! 🚀',
    'Великолепно! ✨',
    'Круто! 💪'
  ]
  
  const randomMessage = messages[Math.floor(Math.random() * messages.length)]

  return (
    <motion.div 
      className="success-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="success-modal"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: 'spring', damping: 15 }}
      >
        <motion.div 
          className="success-emoji"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', damping: 10 }}
        >
          🎊
        </motion.div>
        
        <h2 className="success-title">{randomMessage}</h2>
        <p className="success-subtitle">Задание выполнено верно!</p>
        
        {coins > 0 && (
          <motion.div 
            className="coins-earned"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4, type: 'spring' }}
          >
            <span className="coins-icon">🪙</span>
            <span className="coins-amount">+{coins}</span>
          </motion.div>
        )}
        
        <div className="success-actions">
          {nextTask ? (
            <>
              <button onClick={onClose} className="btn btn-secondary">
                Остаться
              </button>
              <Link 
                to={`/module/${moduleId}/task/${nextTask.id}`}
                className="btn btn-primary"
                onClick={onClose}
              >
                Следующее задание →
              </Link>
            </>
          ) : (
            <>
              <button onClick={onClose} className="btn btn-secondary">
                Закрыть
              </button>
              <Link 
                to={`/module/${moduleId}`}
                className="btn btn-success"
                onClick={onClose}
              >
                🎁 К наградам!
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default SuccessModal
