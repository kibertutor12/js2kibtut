import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { modules, rewards } from '../data/modules'
import { useStore } from '../store/useStore'
import './Shop.css'

function Shop() {
  const {
    coins,
    moduleProgress,
    canClaimReward,
    claimReward,
    getModuleMaxCoins,
    getModuleEarnedCoins,
    earnedRewards
  } = useStore()
  
  const [selectedModule, setSelectedModule] = useState(null)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showRewardModal, setShowRewardModal] = useState(false)
  const [earnedReward, setEarnedReward] = useState(null)
  
  const handleClaimClick = (moduleId) => {
    setSelectedModule(moduleId)
    setShowPasswordModal(true)
    setPassword('')
    setError('')
  }
  
  const handleConfirmClaim = () => {
    if (!selectedModule) return
    
    const result = claimReward(selectedModule, password)
    
    if (result.success) {
      setShowPasswordModal(false)
      setEarnedReward(result.reward)
      setShowRewardModal(true)
      
      // Конфетти!
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6366f1', '#a855f7', '#22c55e', '#fbbf24', '#ff6b6b']
        })
      }, 300)
    } else {
      setError(result.error)
    }
  }
  
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>
          <span>🎁</span> Магазин наград
        </h1>
        <p>Заверши все задания модуля и обменяй монеты на случайную награду!</p>
        
        <div className="coins-balance">
          <span className="coin-icon">🪙</span>
          <span className="coin-amount">{coins}</span>
          <span className="coin-label">монет</span>
        </div>
      </div>
      
      <motion.div 
        className="modules-rewards"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {modules.map(mod => {
          const progress = moduleProgress[mod.id]
          const canClaim = canClaimReward(mod.id)
          const maxCoins = getModuleMaxCoins(mod.id)
          const earnedCoins = getModuleEarnedCoins(mod.id)
          const rewardClaimed = progress?.rewardClaimed
          const completedTasks = progress?.completedTasks?.length || 0
          const allCompleted = completedTasks === mod.tasks.length
          
          // Найти награду за этот модуль, если получена
          const moduleReward = earnedRewards.find(r => r.moduleId === mod.id)
          
          return (
            <motion.div 
              key={mod.id} 
              variants={item}
              className={`reward-module-card ${rewardClaimed ? 'claimed' : ''}`}
            >
              <div 
                className="module-card-header"
                style={{ background: mod.gradient }}
              >
                <span className="module-emoji">{mod.emoji}</span>
                <h3>{mod.title}</h3>
              </div>
              
              <div className="module-card-body">
                {rewardClaimed ? (
                  <div className="claimed-reward">
                    <span className="claimed-emoji">{moduleReward?.emoji || '🎁'}</span>
                    <span className="claimed-text">Получено!</span>
                    <span className="claimed-name">{moduleReward?.name}</span>
                  </div>
                ) : (
                  <>
                    <div className="mystery-box">
                      <motion.div 
                        className="mystery-box-inner"
                        animate={{ 
                          rotateY: canClaim ? [0, 10, -10, 0] : 0,
                          scale: canClaim ? [1, 1.05, 1] : 1
                        }}
                        transition={{ 
                          repeat: canClaim ? Infinity : 0, 
                          duration: 2 
                        }}
                      >
                        <span>🎁</span>
                      </motion.div>
                      <span className="mystery-text">Случайная награда</span>
                    </div>
                    
                    <div className="module-progress-info">
                      <div className="progress-bar">
                        <div 
                          className="progress-bar-fill"
                          style={{ 
                            width: `${(completedTasks / mod.tasks.length) * 100}%`,
                            background: mod.gradient
                          }}
                        />
                      </div>
                      <span className="progress-text">
                        {completedTasks} / {mod.tasks.length} заданий
                      </span>
                    </div>
                    
                    <div className="cost-info">
                      <span className="cost-label">Стоимость:</span>
                      <div className="cost-value">
                        <span>🪙</span>
                        <span>{maxCoins}</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleClaimClick(mod.id)}
                      disabled={!canClaim}
                      className={`btn ${canClaim ? 'btn-gold' : 'btn-secondary'} claim-btn`}
                    >
                      {!allCompleted 
                        ? '🔒 Заверши все задания'
                        : coins < maxCoins
                          ? `Нужно ещё ${maxCoins - coins} 🪙`
                          : '🎉 Получить награду!'
                      }
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )
        })}
      </motion.div>
      
      {/* Коллекция наград */}
      {earnedRewards.length > 0 && (
        <div className="rewards-collection">
          <h2>
            <span>🏆</span> Моя коллекция
          </h2>
          
          <div className="collection-grid">
            {earnedRewards.map((reward, index) => (
              <motion.div 
                key={index}
                className="collection-item"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <span className="collection-emoji">{reward.emoji}</span>
                <span className="collection-name">{reward.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
      
      {/* Превью всех наград */}
      <div className="all-rewards-preview">
        <h2>
          <span>✨</span> Возможные награды
        </h2>
        <p className="preview-subtitle">Собери их все!</p>
        
        <div className="rewards-preview-grid">
          {rewards.map(reward => {
            const owned = earnedRewards.some(r => r.id === reward.id)
            return (
              <div 
                key={reward.id} 
                className={`preview-item ${owned ? 'owned' : ''}`}
              >
                <span className="preview-emoji">
                  {owned ? reward.emoji : '❓'}
                </span>
                <span className="preview-name">
                  {owned ? reward.name : '???'}
                </span>
                {owned && <span className="owned-badge">✓</span>}
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Модальное окно ввода пароля */}
      <AnimatePresence>
        {showPasswordModal && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPasswordModal(false)}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <h3>🔐 Подтверждение</h3>
              <p>Для получения награды требуется подтверждение учителя</p>
              
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError('')
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleConfirmClaim()}
                placeholder="Введите пароль учителя"
                className="password-input"
              />
              
              {error && <p className="error-text">{error}</p>}
              
              <div className="modal-actions">
                <button 
                  onClick={() => setShowPasswordModal(false)}
                  className="btn btn-secondary"
                >
                  Отмена
                </button>
                <button onClick={handleConfirmClaim} className="btn btn-primary">
                  Подтвердить
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Модальное окно полученной награды */}
      <AnimatePresence>
        {showRewardModal && earnedReward && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRewardModal(false)}
          >
            <motion.div 
              className="reward-modal"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', damping: 15 }}
              onClick={e => e.stopPropagation()}
            >
              <motion.div 
                className="reward-emoji-large"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2, type: 'spring', damping: 10 }}
              >
                {earnedReward.emoji}
              </motion.div>
              
              <h2>🎉 Поздравляем!</h2>
              <p className="reward-message">Ты получил награду:</p>
              <h3 className="reward-title">{earnedReward.name}</h3>
              
              <button 
                onClick={() => setShowRewardModal(false)}
                className="btn btn-primary"
              >
                Отлично!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Shop
