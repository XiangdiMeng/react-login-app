import { Outlet, NavLink, Routes, Route } from 'react-router-dom'

export default function SimpleLayout({ user, onLogout, routes }) {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      {/* 顶部导航栏 */}
      <header style={{
        background: 'white',
        padding: '0 30px',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
          <h1 style={{
            fontSize: '24px',
            fontWeight: '700',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0
          }}>
            Dashboard Pro
          </h1>
          <nav style={{ display: 'flex', gap: '8px' }}>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                padding: '8px 16px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#666',
                borderRadius: '8px',
                fontWeight: '500',
                background: isActive ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'
              })}
              end
            >
              首页
            </NavLink>
            <NavLink
              to="/projects"
              style={({ isActive }) => ({
                padding: '8px 16px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#666',
                borderRadius: '8px',
                fontWeight: '500',
                background: isActive ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'
              })}
            >
              项目
            </NavLink>
            <NavLink
              to="/team"
              style={({ isActive }) => ({
                padding: '8px 16px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#666',
                borderRadius: '8px',
                fontWeight: '500',
                background: isActive ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'
              })}
            >
              团队
            </NavLink>
            <NavLink
              to="/reports"
              style={({ isActive }) => ({
                padding: '8px 16px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#666',
                borderRadius: '8px',
                fontWeight: '500',
                background: isActive ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'
              })}
            >
              报告
            </NavLink>
          </nav>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ fontWeight: '500', color: '#333' }}>{user?.split('@')[0]}</span>
          <button
            onClick={onLogout}
            style={{
              padding: '8px 20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            退出
          </button>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main style={{ padding: '30px', maxWidth: '1400px', margin: '0 auto' }}>
        {routes}
      </main>
    </div>
  )
}
