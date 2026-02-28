import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Dashboard.module.css'

export default function Dashboard({ user }) {
  const navigate = useNavigate()
  const [todos, setTodos] = useState([
    { id: 1, text: '完成项目文档', completed: false },
    { id: 2, text: '修复登录Bug', completed: true },
    { id: 3, text: '代码审查', completed: false },
    { id: 4, text: '团队会议', completed: false }
  ])
  const [newTodo, setNewTodo] = useState('')
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0
  })

  // 实时数据
  const [liveData, setLiveData] = useState({
    visitors: 1234,
    pageViews: 5678,
    conversionRate: 3.2
  })

  useEffect(() => {
    // 计算统计数据
    const total = todos.length
    const completed = todos.filter(t => t.completed).length
    const pending = total - completed
    setStats({ totalTasks: total, completedTasks: completed, pendingTasks: pending })

    // 模拟实时数据更新
    const interval = setInterval(() => {
      setLiveData(prev => ({
        visitors: prev.visitors + Math.floor(Math.random() * 10),
        pageViews: prev.pageViews + Math.floor(Math.random() * 20),
        conversionRate: (Math.random() * 2 + 2).toFixed(1)
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [todos])

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: newTodo,
        completed: false
      }])
      setNewTodo('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const quickActions = [
    { icon: '📝', label: '新建项目', color: '#667eea', path: '/projects' },
    { icon: '📊', label: '查看报告', color: '#764ba2', path: '/reports' },
    { icon: '⚙️', label: '系统设置', color: '#f093fb', action: () => alert('设置功能开发中...') },
    { icon: '👥', label: '团队成员', color: '#4facfe', path: '/team' }
  ]

  const recentActivities = [
    { id: 1, action: '完成了任务', target: '用户登录功能', time: '5分钟前', type: 'success' },
    { id: 2, action: '评论了', target: '项目需求文档', time: '15分钟前', type: 'info' },
    { id: 3, action: '创建了', target: '新组件 Header', time: '1小时前', type: 'create' },
    { id: 4, action: '修复了', target: '导航栏Bug', time: '2小时前', type: 'fix' }
  ]

  return (
    <div className={styles.dashboard}>
      <div className={styles.container}>
        {/* 欢迎区域 */}
        <section className={styles.welcome}>
          <h2>欢迎回来, {user?.split('@')[0]}! 👋</h2>
          <p>今天是 {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}</p>
        </section>

        {/* 统计卡片 */}
        <section className={styles.stats}>
          <div className={styles.statCard + ' ' + styles.blue}>
            <div className={styles.statIcon}>👥</div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>访客数</p>
              <p className={styles.statValue}>{liveData.visitors.toLocaleString()}</p>
              <p className={styles.statChange}>+12.5%</p>
            </div>
          </div>
          <div className={styles.statCard + ' ' + styles.purple}>
            <div className={styles.statIcon}>📊</div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>页面浏览</p>
              <p className={styles.statValue}>{liveData.pageViews.toLocaleString()}</p>
              <p className={styles.statChange}>+8.3%</p>
            </div>
          </div>
          <div className={styles.statCard + ' ' + styles.green}>
            <div className={styles.statIcon}>✅</div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>已完成任务</p>
              <p className={styles.statValue}>{stats.completedTasks}</p>
              <p className={styles.statChange}>共 {stats.totalTasks} 个</p>
            </div>
          </div>
          <div className={styles.statCard + ' ' + styles.orange}>
            <div className={styles.statIcon}>📈</div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>转化率</p>
              <p className={styles.statValue}>{liveData.conversionRate}%</p>
              <p className={styles.statChange}>+2.1%</p>
            </div>
          </div>
        </section>

        <div className={styles.content}>
          {/* 左侧列 */}
          <div className={styles.leftColumn}>
            {/* 快捷操作 */}
            <section className={styles.card}>
              <h3 className={styles.cardTitle}>快捷操作</h3>
              <div className={styles.quickActions}>
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    className={styles.actionBtn}
                    style={{ '--accent-color': action.color }}
                    onClick={() => action.path ? navigate(action.path) : action.action?.()}
                  >
                    <span className={styles.actionIcon}>{action.icon}</span>
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* 待办事项 */}
            <section className={styles.card}>
              <h3 className={styles.cardTitle}>待办事项</h3>
              <div className={styles.todoInput}>
                <input
                  type="text"
                  placeholder="添加新任务..."
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                  className={styles.todoInputField}
                />
                <button onClick={addTodo} className={styles.addBtn}>添加</button>
              </div>
              <div className={styles.todoList}>
                {todos.map(todo => (
                  <div key={todo.id} className={styles.todoItem}>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className={styles.todoCheckbox}
                    />
                    <span className={todo.completed ? styles.todoCompleted : ''}>
                      {todo.text}
                    </span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className={styles.deleteBtn}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
              {todos.length === 0 && (
                <p className={styles.emptyState}>暂无待办事项</p>
              )}
            </section>
          </div>

          {/* 右侧列 */}
          <div className={styles.rightColumn}>
            {/* 最近活动 */}
            <section className={styles.card}>
              <h3 className={styles.cardTitle}>最近活动</h3>
              <div className={styles.activityList}>
                {recentActivities.map(activity => (
                  <div key={activity.id} className={styles.activityItem}>
                    <span className={`${styles.activityDot} ${styles[activity.type]}`}></span>
                    <div className={styles.activityContent}>
                      <p>
                        <strong>{activity.action}</strong> {activity.target}
                      </p>
                      <span className={styles.activityTime}>{activity.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 进度条 */}
            <section className={styles.card}>
              <h3 className={styles.cardTitle}>项目进度</h3>
              <div className={styles.progressList}>
                {[
                  { name: '前端开发', progress: 75, color: '#667eea' },
                  { name: '后端API', progress: 60, color: '#764ba2' },
                  { name: '测试', progress: 40, color: '#f093fb' },
                  { name: '文档', progress: 90, color: '#4facfe' }
                ].map((item, index) => (
                  <div key={index} className={styles.progressItem}>
                    <div className={styles.progressHeader}>
                      <span>{item.name}</span>
                      <span>{item.progress}%</span>
                    </div>
                    <div className={styles.progressBg}>
                      <div
                        className={styles.progressFill}
                        style={{ width: `${item.progress}%`, backgroundColor: item.color }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
