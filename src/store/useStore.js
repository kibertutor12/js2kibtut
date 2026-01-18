import { create } from 'zustand'
import { modules, rewards } from '../data/modules'

const STORAGE_KEY = 'js-academy-progress'
const ADMIN_PASSWORD = '30028040'

const getInitialProgress = () => {
  const moduleProgress = {}
  modules.forEach(mod => {
    moduleProgress[mod.id] = {
      theoryRead: false,
      completedTasks: [],
      rewardClaimed: false
    }
  })
  return moduleProgress
}

export const useStore = create((set, get) => ({
  // Состояние пользователя
  playerName: 'Ученик',
  coins: 0,
  earnedRewards: [],
  moduleProgress: getInitialProgress(),
  savedCode: {},
  
  // Админ режим
  isAdmin: false,
  
  // Загрузка прогресса из localStorage
  loadProgress: () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        set({
          playerName: data.playerName || 'Ученик',
          coins: data.coins || 0,
          earnedRewards: data.earnedRewards || [],
          moduleProgress: data.moduleProgress || getInitialProgress(),
          savedCode: data.savedCode || {}
        })
      }
    } catch (e) {
      console.error('Failed to load progress:', e)
    }
  },
  
  // Сохранение прогресса
  saveProgress: () => {
    const { playerName, coins, earnedRewards, moduleProgress, savedCode } = get()
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        playerName,
        coins,
        earnedRewards,
        moduleProgress,
        savedCode
      }))
    } catch (e) {
      console.error('Failed to save progress:', e)
    }
  },
  
  // Установка имени
  setPlayerName: (name) => {
    set({ playerName: name })
    get().saveProgress()
  },
  
  // Отметить теорию как прочитанную
  markTheoryRead: (moduleId) => {
    set(state => ({
      moduleProgress: {
        ...state.moduleProgress,
        [moduleId]: {
          ...state.moduleProgress[moduleId],
          theoryRead: true
        }
      }
    }))
    get().saveProgress()
  },
  
  // Завершить задание
  completeTask: (moduleId, taskId, coinsEarned) => {
    const state = get()
    const progress = state.moduleProgress[moduleId]
    
    // Если задание уже выполнено, не начисляем монеты повторно
    if (progress.completedTasks.includes(taskId)) {
      return false
    }
    
    set(state => ({
      coins: state.coins + coinsEarned,
      moduleProgress: {
        ...state.moduleProgress,
        [moduleId]: {
          ...state.moduleProgress[moduleId],
          completedTasks: [...state.moduleProgress[moduleId].completedTasks, taskId]
        }
      }
    }))
    get().saveProgress()
    return true
  },
  
  // Проверка, выполнено ли задание
  isTaskCompleted: (moduleId, taskId) => {
    const state = get()
    return state.moduleProgress[moduleId]?.completedTasks.includes(taskId) || false
  },
  
  // Проверка доступности задания
  isTaskUnlocked: (moduleId, taskId) => {
    const state = get()
    const mod = modules.find(m => m.id === moduleId)
    if (!mod) return false
    
    // Админ может всё
    if (state.isAdmin) return true
    
    // Первое задание всегда доступно если теория прочитана
    const taskIndex = mod.tasks.findIndex(t => t.id === taskId)
    if (taskIndex === 0) {
      return state.moduleProgress[moduleId]?.theoryRead || false
    }
    
    // Остальные задания доступны после выполнения предыдущего
    const prevTask = mod.tasks[taskIndex - 1]
    return state.moduleProgress[moduleId]?.completedTasks.includes(prevTask.id) || false
  },
  
  // Сохранить код для задания
  saveCode: (taskId, code) => {
    set(state => ({
      savedCode: {
        ...state.savedCode,
        [taskId]: code
      }
    }))
    get().saveProgress()
  },
  
  // Получить сохранённый код
  getSavedCode: (taskId) => {
    return get().savedCode[taskId] || null
  },
  
  // Получить количество монет за модуль (максимум)
  getModuleMaxCoins: (moduleId) => {
    const mod = modules.find(m => m.id === moduleId)
    if (!mod) return 0
    return mod.tasks.reduce((sum, task) => sum + task.coins, 0)
  },
  
  // Получить заработанные монеты за модуль
  getModuleEarnedCoins: (moduleId) => {
    const state = get()
    const mod = modules.find(m => m.id === moduleId)
    if (!mod) return 0
    
    const completedTasks = state.moduleProgress[moduleId]?.completedTasks || []
    return mod.tasks
      .filter(task => completedTasks.includes(task.id))
      .reduce((sum, task) => sum + task.coins, 0)
  },
  
  // Проверка можно ли получить награду
  canClaimReward: (moduleId) => {
    const state = get()
    const progress = state.moduleProgress[moduleId]
    if (!progress || progress.rewardClaimed) return false
    
    const maxCoins = get().getModuleMaxCoins(moduleId)
    const earnedCoins = get().getModuleEarnedCoins(moduleId)
    
    return earnedCoins >= maxCoins && state.coins >= maxCoins
  },
  
  // Получить награду (требует пароль администратора)
  claimReward: (moduleId, password) => {
    if (password !== ADMIN_PASSWORD) {
      return { success: false, error: 'Неверный пароль' }
    }
    
    const state = get()
    if (!get().canClaimReward(moduleId)) {
      return { success: false, error: 'Нельзя получить награду' }
    }
    
    const cost = get().getModuleMaxCoins(moduleId)
    
    // Выбираем случайную награду
    const randomReward = rewards[Math.floor(Math.random() * rewards.length)]
    
    set(state => ({
      coins: state.coins - cost,
      earnedRewards: [...state.earnedRewards, { 
        ...randomReward, 
        earnedAt: Date.now(),
        moduleId 
      }],
      moduleProgress: {
        ...state.moduleProgress,
        [moduleId]: {
          ...state.moduleProgress[moduleId],
          rewardClaimed: true
        }
      }
    }))
    get().saveProgress()
    
    return { success: true, reward: randomReward }
  },
  
  // Вход в режим администратора
  loginAdmin: (password) => {
    if (password === ADMIN_PASSWORD) {
      set({ isAdmin: true })
      return true
    }
    return false
  },
  
  // Выход из режима администратора
  logoutAdmin: () => {
    set({ isAdmin: false })
  },
  
  // Разблокировать все уровни (только для админа)
  unlockAll: () => {
    const state = get()
    if (!state.isAdmin) return false
    
    const newProgress = {}
    modules.forEach(mod => {
      newProgress[mod.id] = {
        theoryRead: true,
        completedTasks: mod.tasks.map(t => t.id),
        rewardClaimed: state.moduleProgress[mod.id]?.rewardClaimed || false
      }
    })
    
    // Начисляем монеты за все задания
    const totalCoins = modules.reduce((sum, mod) => 
      sum + mod.tasks.reduce((s, t) => s + t.coins, 0), 0
    )
    
    set({
      moduleProgress: newProgress,
      coins: totalCoins
    })
    get().saveProgress()
    return true
  },
  
  // Сброс прогресса
  resetProgress: () => {
    set({
      playerName: 'Ученик',
      coins: 0,
      earnedRewards: [],
      moduleProgress: getInitialProgress(),
      savedCode: {}
    })
    get().saveProgress()
  },
  
  // Получить общую статистику
  getStats: () => {
    const state = get()
    let totalTasks = 0
    let completedTasks = 0
    
    modules.forEach(mod => {
      totalTasks += mod.tasks.length
      completedTasks += state.moduleProgress[mod.id]?.completedTasks.length || 0
    })
    
    return {
      totalTasks,
      completedTasks,
      totalRewards: state.earnedRewards.length,
      coins: state.coins
    }
  }
}))
