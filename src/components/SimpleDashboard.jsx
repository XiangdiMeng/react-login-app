import { useState } from 'react'

export default function SimpleDashboard({ user }) {
  console.log('SimpleDashboard 渲染，用户:', user)

  const [todos, setTodos] = useState([
    { id: 1, text: '完成项目文档', completed: false },
    { id: 2, text: '代码审查', completed: false }
  ])

  return (
    <div>
      <div style={{ background: 'yellow', padding: '20px', borderRadius: '12px', marginBottom: '30px' }}>
        <h2 style={{ margin: '0 0 10px 0' }}>🏠 欢迎回来, {user?.split('@')[0]}!</h2>
        <p style={{ margin: 0 }}>今天是 {new Date().toLocaleDateString('zh-CN')}</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: '0 0 10px 0', color: '#999', fontSize: '14px' }}>访客数</p>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: '700', color: '#333' }}>1,234</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: '0 0 10px 0', color: '#999', fontSize: '14px' }}>页面浏览</p>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: '700', color: '#333' }}>5,678</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: '0 0 10px 0', color: '#999', fontSize: '14px' }}>转化率</p>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: '700', color: '#333' }}>3.2%</p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: '0 0 10px 0', color: '#999', fontSize: '14px' }}>跳出率</p>
          <p style={{ margin: 0, fontSize: '28px', fontWeight: '700', color: '#333' }}>32.5%</p>
        </div>
      </div>

      <div style={{ background: 'white', padding: '24px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <h3 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>📝 待办事项</h3>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="添加新任务..."
            style={{
              flex: 1,
              padding: '12px',
              border: '2px solid #e1e1e1',
              borderRadius: '8px',
              fontSize: '14px'
            }}
          />
          <button style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '500',
            cursor: 'pointer'
          }}>
            添加
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {todos.map(todo => (
            <div key={todo.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#f9f9f9', borderRadius: '8px' }}>
              <input type="checkbox" checked={todo.completed} style={{ width: '18px', height: '18px' }} />
              <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none', color: todo.completed ? '#999' : '#333' }}>
                {todo.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
