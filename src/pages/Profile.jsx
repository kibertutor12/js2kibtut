import { useState } from 'react'
import { motion } from 'framer-motion'
import { modules } from '../data/modules'
import { useStore } from '../store/useStore'
import './Profile.css'

function Profile() {
  const {
    playerName,
    setPlayerName,
    coins,
    earnedRewards,
    moduleProgress,
    getStats,
    resetProgress,
    isAdmin,
    loginAdmin,
    logoutAdmin,
    unlockAll
  } = useStore()
  
  const [isEditing, setIsEditing] = useState(false)
  const [newName, setNewName] = useState(playerName)
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')
  const [adminError, setAdminError] = useState('')
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  
  const stats = getStats()
  
  const handleSaveName = () => {
    if (newName.trim()) {
      setPlayerName(newName.trim())
    }
    setIsEditing(false)
  }
  
  const handleAdminLogin = () => {
    if (loginAdmin(adminPassword)) {
      setShowAdminLogin(false)
      setAdminPassword('')
      setAdminError('')
    } else {
      setAdminError('Неверный пароль')
    }
  }
  
  const handleReset = () => {
    resetProgress()
    setShowResetConfirm(false)
  }
  
  const handleUnlockAll = () => {
    if (confirm('Разблокировать все задания и начислить монеты?')) {
      unlockAll()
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
    <div className="profile-page">
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="profile-content"
      >
        {/* Профиль */}
        <motion.div variants={item} className="profile-card">
          <div className="profile-avatar">
            <span>🧑‍💻</span>
          </div>
          
          <div className="profile-info">
            {isEditing ? (
              <div className="name-edit">
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                  maxLength={20}
                  autoFocus
                />
                <button onClick={handleSaveName} className="btn btn-primary btn-sm">
                  ✓
                </button>
              </div>
            ) : (
              <div className="name-display">
                <h1>{playerName}</h1>
                <button 
                  onClick={() => {
                    setNewName(playerName)
                    setIsEditing(true)
                  }}
                  className="edit-btn"
                >
                  ✏️
                </button>
              </div>
            )}
            <p>Юный программист</p>
          </div>
          
          <div className="profile-coins">
            <span className="coin-icon">🪙</span>
            <span className="coin-count">{coins}</span>
            <span className="coin-label">монет</span>
          </div>
        </motion.div>
        
        {/* Статистика */}
        <motion.div variants={item} className="stats-section">
          <h2 className="section-title">
            <span>📊</span> Статистика
          </h2>
          
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon">✅</span>
              <span className="stat-value">{stats.completedTasks}</span>
              <span className="stat-label">Выполнено заданий</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📝</span>
              <span className="stat-value">{stats.totalTasks}</span>
              <span className="stat-label">Всего заданий</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">🎁</span>
              <span className="stat-value">{stats.totalRewards}</span>
              <span className="stat-label">Получено наград</span>
            </div>
            <div className="stat-card">
              <span className="stat-icon">📈</span>
              <span className="stat-value">
                {stats.totalTasks > 0 
                  ? Math.round((stats.completedTasks / stats.totalTasks) * 100) 
                  : 0}%
              </span>
              <span className="stat-label">Общий прогресс</span>
            </div>
          </div>
        </motion.div>
        
        {/* Прогресс по модулям */}
        <motion.div variants={item} className="modules-progress-section">
          <h2 className="section-title">
            <span>📚</span> Прогресс по модулям
          </h2>
          
          <div className="modules-progress-list">
            {modules.map(mod => {
              const progress = moduleProgress[mod.id]
              const completed = progress?.completedTasks?.length || 0
              const total = mod.tasks.length
              const percent = Math.round((completed / total) * 100)
              
              return (
                <div key={mod.id} className="module-progress-item">
                  <div className="module-progress-header">
                    <span className="module-emoji">{mod.emoji}</span>
                    <span className="module-name">{mod.title}</span>
                    <span className="module-percent">{percent}%</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-bar-fill"
                      style={{ 
                        width: `${percent}%`,
                        background: mod.gradient
                      }}
                    />
                  </div>
                  <div className="module-tasks-count">
                    {completed} из {total} заданий
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
        
        {/* Награды */}
        {earnedRewards.length > 0 && (
          <motion.div variants={item} className="rewards-section">
            <h2 className="section-title">
              <span>🏆</span> Мои награды
            </h2>
            
            <div className="rewards-grid">
              {earnedRewards.map((reward, index) => (
                <motion.div 
                  key={index}
                  className="reward-card"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="reward-emoji">{reward.emoji}</span>
                  <span className="reward-name">{reward.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Админ панель */}
        <motion.div variants={item} className="admin-section">
          <h2 className="section-title">
            <span>⚙️</span> Настройки
          </h2>
          
          <div className="settings-card">
            {isAdmin ? (
              <div className="admin-panel">
                <div className="admin-badge-large">
                  <span>👑</span>
                  <span>Режим администратора активен</span>
                </div>
                
                <div className="admin-actions">
                  <button onClick={handleUnlockAll} className="btn btn-gold">
                    🔓 Разблокировать всё
                  </button>
                  <button onClick={logoutAdmin} className="btn btn-secondary">
                    Выйти из админ-режима
                  </button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setShowAdminLogin(true)}
                className="btn btn-secondary"
              >
                🔑 Режим администратора
              </button>
            )}
            
            <div className="danger-zone">
              <button 
                onClick={() => setShowResetConfirm(true)}
                className="btn-danger"
              >
                🗑️ Сбросить прогресс
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
      
      {/* Модальное окно входа в админку */}
      {showAdminLogin && (
        <div className="modal-overlay" onClick={() => setShowAdminLogin(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>🔐 Вход в режим администратора</h3>
            <p>Введите пароль администратора</p>
            
            <input
              type="password"
              value={adminPassword}
              onChange={(e) => {
                setAdminPassword(e.target.value)
                setAdminError('')
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleAdminLogin()}
              placeholder="Пароль"
              className="password-input"
            />
            
            {adminError && <p className="error-text">{adminError}</p>}
            
            <div className="modal-actions">
              <button 
                onClick={() => setShowAdminLogin(false)}
                className="btn btn-secondary"
              >
                Отмена
              </button>
              <button onClick={handleAdminLogin} className="btn btn-primary">
                Войти
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Подтверждение сброса */}
      {showResetConfirm && (
        <div className="modal-overlay" onClick={() => setShowResetConfirm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>⚠️ Сбросить прогресс?</h3>
            <p>Это действие удалит весь прогресс, монеты и полученные награды. Отменить это будет невозможно!</p>
            
            <div className="modal-actions">
              <button 
                onClick={() => setShowResetConfirm(false)}
                className="btn btn-secondary"
              >
                Отмена
              </button>
              <button onClick={handleReset} className="btn btn-danger">
                Да, сбросить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile
