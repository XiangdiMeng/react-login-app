import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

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

  const [liveData, setLiveData] = useState({
    visitors: 1234,
    pageViews: 5678,
    conversionRate: 3.2
  })

  useEffect(() => {
    const total = todos.length
    const completed = todos.filter(t => t.completed).length
    const pending = total - completed
    setStats({ totalTasks: total, completedTasks: completed, pendingTasks: pending })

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
    { icon: '📝', label: '新建项目', path: '/projects' },
    { icon: '📊', label: '查看报告', path: '/reports' },
    { icon: '⚙️', label: '系统设置', action: () => alert('设置功能开发中...') },
    { icon: '👥', label: '团队成员', path: '/team' }
  ]

  const recentActivities = [
    { id: 1, action: '完成了任务', target: '用户登录功能', time: '5分钟前', color: '#4caf50' },
    { id: 2, action: '评论了', target: '项目需求文档', time: '15分钟前', color: '#2196f3' },
    { id: 3, action: '创建了', target: '新组件 Header', time: '1小时前', color: '#9c27b0' },
    { id: 4, action: '修复了', target: '导航栏Bug', time: '2小时前', color: '#ff9800' }
  ]

  return (
    <div>
      {/* 欢迎区域 */}
      <section style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: '28px', color: '#333', margin: '0 0 8px 0' }}>
          欢迎回来, {user?.split('@')[0]}! 👋
        </h2>
        <p style={{ color: '#666', margin: 0 }}>
          今天是 {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
        </p>
      </section>

      {/* 统计卡片 */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <div style={{ fontSize: '40px', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '12px' }}>👥</div>
          <div>
            <p style={{ color: '#999', fontSize: '14px', margin: '0 0 5px 0' }}>访客数</p>
            <p style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0 0 5px 0' }}>{liveData.visitors.toLocaleString()}</p>
            <p style={{ color: '#4caf50', fontSize: '13px', margin: 0 }}>+12.5%</p>
          </div>
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <div style={{ fontSize: '40px', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', borderRadius: '12px' }}>📊</div>
          <div>
            <p style={{ color: '#999', fontSize: '14px', margin: '0 0 5px 0' }}>页面浏览</p>
            <p style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0 0 5px 0' }}>{liveData.pageViews.toLocaleString()}</p>
            <p style={{ color: '#4caf50', fontSize: '13px', margin: 0 }}>+8.3%</p>
          </div>
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <div style={{ fontSize: '40px', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', borderRadius: '12px' }}>✅</div>
          <div>
            <p style={{ color: '#999', fontSize: '14px', margin: '0 0 5px 0' }}>已完成任务</p>
            <p style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0 0 5px 0' }}>{stats.completedTasks}</p>
            <p style={{ color: '#4caf50', fontSize: '13px', margin: 0 }}>共 {stats.totalTasks} 个</p>
          </div>
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
          <div style={{ fontSize: '40px', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', borderRadius: '12px' }}>📈</div>
          <div>
            <p style={{ color: '#999', fontSize: '14px', margin: '0 0 5px 0' }}>转化率</p>
            <p style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0 0 5px 0' }}>{liveData.conversionRate}%</p>
            <p style={{ color: '#4caf50', fontSize: '13px', margin: 0 }}>+2.1%</p>
          </div>
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        {/* 左侧列 */}
        <div>
          {/* 快捷操作 */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '20px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
            <h3 style={{ fontSize: '18px', color: '#333', margin: '0 0 20px 0' }}>快捷操作</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => action.path ? navigate(action.path) : action.action?.()}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px',
                    border: '2px solid #f0f0f0',
                    background: 'white',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#333',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.target.style.background = action.path ? '#667eea' : '#f0f0f0'; e.target.style.color = 'white'; e.target.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={(e) => { e.target.style.background = 'white'; e.target.style.color = '#333'; e.target.style.transform = 'translateY(0)' }}
                >
                  <span style={{ fontSize: '24px' }}>{action.icon}</span>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 待办事项 */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
            <h3 style={{ fontSize: '18px', color: '#333', margin: '0 0 20px 0' }}>待办事项</h3>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="添加新任务..."
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                style={{
                  flex: 1,
                  padding: '12px',
                  border: '2px solid #e1e1e1',
                  borderRadius: '8px',
                  fontSize: '14px'
                }}
              />
              <button
                onClick={addTodo}
                style={{
                  padding: '12px 24px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                添加
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {todos.map(todo => (
                <div key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f9f9f9', borderRadius: '8px' }}>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#999' : '#333' }}>
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    style={{
                      width: '24px',
                      height: '24px',
                      border: 'none',
                      background: '#ff4757',
                      color: 'white',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '18px',
                      lineHeight: 1,
                      opacity: 0,
                      transition: 'opacity 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.opacity = 1}
                    onMouseLeave={(e) => e.target.style.opacity = 0}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            {todos.length === 0 && (
              <p style={{ textAlign: 'center', color: '#999', padding: '20px', margin: 0 }}>暂无待办事项</p>
            )}
          </div>
        </div>

        {/* 右侧列 */}
        <div>
          {/* 最近活动 */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '20px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
            <h3 style={{ fontSize: '18px', color: '#333', margin: '0 0 20px 0' }}>最近活动</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recentActivities.map(activity => (
                <div key={activity.id} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: activity.color, flexShrink: 0, marginTop: '6px' }}></span>
                  <div>
                    <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#333' }}>
                      <strong>{activity.action}</strong> {activity.target}
                    </p>
                    <span style={{ fontSize: '12px', color: '#999' }}>{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 项目进度 */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)' }}>
            <h3 style={{ fontSize: '18px', color: '#333', margin: '0 0 20px 0' }}>项目进度</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { name: '前端开发', progress: 75, color: '#667eea' },
                { name: '后端API', progress: 60, color: '#764ba2' },
                { name: '测试', progress: 40, color: '#f093fb' },
                { name: '文档', progress: 90, color: '#4facfe' }
              ].map((item, index) => (
                <div key={index}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                    <span style={{ color: '#333', fontWeight: 500 }}>{item.name}</span>
                    <span style={{ color: '#333', fontWeight: 600 }}>{item.progress}%</span>
                  </div>
                  <div style={{ height: '8px', background: '#f0f0f0', borderRadius: '10px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: item.color, borderRadius: '10px', width: `${item.progress}%`, transition: 'width 0.5s ease' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
