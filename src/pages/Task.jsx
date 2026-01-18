import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Editor from '@monaco-editor/react'
import { modules } from '../data/modules'
import { useStore } from '../store/useStore'
import SuccessModal from '../components/SuccessModal'
import './Task.css'

function Task() {
  const { moduleId, taskId } = useParams()
  const navigate = useNavigate()
  const {
    isTaskCompleted,
    isTaskUnlocked,
    completeTask,
    saveCode,
    getSavedCode,
    isAdmin
  } = useStore()
  
  const mod = modules.find(m => m.id === moduleId)
  const task = mod?.tasks.find(t => t.id === taskId)
  const taskIndex = mod?.tasks.findIndex(t => t.id === taskId)
  const nextTask = mod?.tasks[taskIndex + 1]
  
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [isRunning, setIsRunning] = useState(false)
  const [testResults, setTestResults] = useState(null)
  const [showHint, setShowHint] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [earnedCoins, setEarnedCoins] = useState(0)
  const editorRef = useRef(null)
  
  const completed = task ? isTaskCompleted(moduleId, taskId) : false
  const unlocked = task ? isTaskUnlocked(moduleId, taskId) : false
  
  // Загрузка сохранённого кода или шаблона
  useEffect(() => {
    if (task) {
      const savedCode = getSavedCode(taskId)
      setCode(savedCode || task.template)
    }
  }, [taskId, task])
  
  // Сохранение кода при изменении
  useEffect(() => {
    if (code && taskId) {
      const timer = setTimeout(() => {
        saveCode(taskId, code)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [code, taskId])
  
  if (!mod || !task) {
    return (
      <div className="not-found">
        <h2>Задание не найдено 😢</h2>
        <Link to={`/module/${moduleId}`} className="btn btn-primary">
          К модулю
        </Link>
      </div>
    )
  }
  
  if (!unlocked && !isAdmin) {
    return (
      <div className="not-found">
        <h2>🔒 Задание заблокировано</h2>
        <p>Сначала выполни предыдущие задания!</p>
        <Link to={`/module/${moduleId}`} className="btn btn-primary">
          К модулю
        </Link>
      </div>
    )
  }
  
  // Выполнение кода
  const runCode = () => {
    setIsRunning(true)
    setTestResults(null)
    setOutput('')
    
    // Собираем console.log вывод
    const logs = []
    const originalConsole = console.log
    
    setTimeout(() => {
      try {
        // Безопасное выполнение кода
        const safeCode = `
          "use strict";
          const console = {
            log: (...args) => __logs.push(args.map(a => 
              typeof a === 'object' ? JSON.stringify(a) : String(a)
            ).join(' '))
          };
          ${code}
        `
        
        const __logs = logs
        // eslint-disable-next-line no-new-func
        new Function('__logs', safeCode)(logs)
        
        setOutput(logs.join('\n'))
      } catch (error) {
        // Обработка ошибок с понятными сообщениями
        let errorMessage = error.message
        
        if (errorMessage.includes('Unexpected token')) {
          errorMessage = '❌ Синтаксическая ошибка: проверь скобки и точки с запятой'
        } else if (errorMessage.includes('is not defined')) {
          const varName = errorMessage.split(' ')[0]
          errorMessage = `❌ Переменная "${varName}" не определена. Проверь правильность написания!`
        } else if (errorMessage.includes('is not a function')) {
          errorMessage = '❌ Это не функция. Проверь правильность вызова!'
        }
        
        setOutput(`Ошибка: ${errorMessage}`)
      }
      
      setIsRunning(false)
    }, 100)
  }
  
  // Проверка решения
  const checkSolution = () => {
    setIsRunning(true)
    setTestResults(null)
    
    setTimeout(() => {
      const logs = []
      
      try {
        const safeCode = `
          "use strict";
          const console = {
            log: (...args) => __logs.push(args.map(a => 
              typeof a === 'object' ? JSON.stringify(a) : String(a)
            ).join(' '))
          };
          ${code}
        `
        
        const __logs = logs
        // eslint-disable-next-line no-new-func
        new Function('__logs', safeCode)(logs)
        
        const outputStr = logs.join('\n')
        setOutput(outputStr)
        
        // Проверяем тесты
        const results = task.tests.map(test => ({
          name: test.name,
          passed: test.check(outputStr)
        }))
        
        setTestResults(results)
        
        const allPassed = results.every(r => r.passed)
        
        if (allPassed && !completed) {
          // Начисляем монеты
          const gotCoins = completeTask(moduleId, taskId, task.coins)
          if (gotCoins) {
            setEarnedCoins(task.coins)
          }
          setShowSuccess(true)
        }
        
      } catch (error) {
        let errorMessage = error.message
        
        if (errorMessage.includes('Unexpected token')) {
          errorMessage = '❌ Синтаксическая ошибка: проверь скобки и точки с запятой'
        } else if (errorMessage.includes('is not defined')) {
          const varName = errorMessage.split(' ')[0]
          errorMessage = `❌ Переменная "${varName}" не определена`
        }
        
        setOutput(`Ошибка: ${errorMessage}`)
        setTestResults([{ name: 'Выполнение кода', passed: false }])
      }
      
      setIsRunning(false)
    }, 300)
  }
  
  // Сброс к шаблону
  const resetCode = () => {
    if (confirm('Сбросить код к начальному шаблону?')) {
      setCode(task.template)
      saveCode(taskId, task.template)
    }
  }
  
  // Показать решение (только админ)
  const showSolution = () => {
    if (isAdmin && confirm('Показать решение?')) {
      setCode(task.solution)
    }
  }
  
  const levelNames = {
    1: { name: 'Базовый', color: '#22c55e', emoji: '🌱' },
    2: { name: 'Средний', color: '#f59e0b', emoji: '🌿' },
    3: { name: 'Продвинутый', color: '#ef4444', emoji: '🌳' }
  }
  
  const levelInfo = levelNames[task.level]

  return (
    <div className="task-page">
      <div className="task-header-bar">
        <button onClick={() => navigate(`/module/${moduleId}`)} className="back-btn">
          <span>←</span> К модулю
        </button>
        
        <div className="task-nav">
          {taskIndex > 0 && (
            <Link 
              to={`/module/${moduleId}/task/${mod.tasks[taskIndex - 1].id}`}
              className="nav-task-btn"
            >
              ← Пред.
            </Link>
          )}
          <span className="task-position">
            Задание {taskIndex + 1} из {mod.tasks.length}
          </span>
          {nextTask && isTaskUnlocked(moduleId, nextTask.id) && (
            <Link 
              to={`/module/${moduleId}/task/${nextTask.id}`}
              className="nav-task-btn"
            >
              След. →
            </Link>
          )}
        </div>
      </div>
      
      <div className="task-layout">
        {/* Левая панель - описание */}
        <div className="task-description-panel">
          <div className="task-title-block">
            <div className="task-title-row">
              <h1>{task.title}</h1>
              {completed && <span className="completed-badge">✅ Выполнено</span>}
            </div>
            <div className="task-meta">
              <div 
                className="level-badge"
                style={{ background: levelInfo.color }}
              >
                <span>{levelInfo.emoji}</span>
                <span>{levelInfo.name}</span>
              </div>
              <div className="reward-badge">
                <span>🪙</span>
                <span>+{task.coins}</span>
              </div>
            </div>
          </div>
          
          <div className="task-description-content">
            {task.description.split('\n').map((line, i) => {
              if (line.startsWith('```')) {
                return null
              }
              return (
                <p key={i} dangerouslySetInnerHTML={{
                  __html: line
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/`([^`]+)`/g, '<code>$1</code>')
                }} />
              )
            })}
          </div>
          
          {/* Подсказка */}
          <div className="hint-section">
            <button 
              className={`hint-toggle ${showHint ? 'active' : ''}`}
              onClick={() => setShowHint(!showHint)}
            >
              <span>💡</span>
              {showHint ? 'Скрыть подсказку' : 'Показать подсказку'}
            </button>
            
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="hint-content"
                >
                  <p>{task.hint}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Результаты тестов */}
          {testResults && (
            <div className="test-results">
              <h3>Результаты проверки:</h3>
              {testResults.map((result, i) => (
                <div 
                  key={i} 
                  className={`test-result ${result.passed ? 'passed' : 'failed'}`}
                >
                  <span>{result.passed ? '✅' : '❌'}</span>
                  <span>{result.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Правая панель - редактор */}
        <div className="task-editor-panel">
          <div className="editor-container">
            <div className="editor-header">
              <div className="editor-dots">
                <span></span><span></span><span></span>
              </div>
              <span className="editor-title">Редактор кода</span>
              <div className="editor-actions">
                <button onClick={resetCode} className="editor-btn" title="Сбросить">
                  🔄
                </button>
                {isAdmin && (
                  <button onClick={showSolution} className="editor-btn" title="Решение">
                    🔑
                  </button>
                )}
              </div>
            </div>
            
            <Editor
              height="300px"
              language="javascript"
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              onMount={(editor) => {
                editorRef.current = editor
              }}
              options={{
                minimap: { enabled: false },
                fontSize: 15,
                fontFamily: 'JetBrains Mono, monospace',
                lineNumbers: 'on',
                roundedSelection: true,
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
                wordWrap: 'on',
                autoClosingBrackets: 'always',
                autoClosingQuotes: 'always',
                formatOnPaste: true,
                suggestOnTriggerCharacters: true,
                padding: { top: 16, bottom: 16 }
              }}
            />
          </div>
          
          <div className="editor-buttons">
            <button 
              onClick={runCode} 
              className="btn btn-secondary"
              disabled={isRunning}
            >
              ▶ Запустить
            </button>
            <button 
              onClick={checkSolution} 
              className="btn btn-primary"
              disabled={isRunning}
            >
              {isRunning ? '⏳ Проверка...' : '✓ Проверить решение'}
            </button>
          </div>
          
          {/* Консоль вывода */}
          <div className="console-container">
            <div className="console-header">
              <span>📟</span> Консоль
            </div>
            <div className="console-output">
              {output ? (
                <pre>{output}</pre>
              ) : (
                <span className="console-placeholder">
                  Здесь появится вывод твоей программы...
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Модальное окно успеха */}
      <AnimatePresence>
        {showSuccess && (
          <SuccessModal
            coins={earnedCoins}
            nextTask={nextTask}
            moduleId={moduleId}
            onClose={() => setShowSuccess(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default Task
