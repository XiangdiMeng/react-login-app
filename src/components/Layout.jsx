import { Outlet, NavLink } from 'react-router-dom'
import NotificationCenter from './NotificationCenter'
import styles from './Layout.module.css'

export default function Layout({ user, onLogout }) {
  return (
    <div className={styles.layout}>
      {/* 顶部导航栏 */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <h1 className={styles.logo}>Dashboard Pro</h1>
          <nav className={styles.nav}>
            <NavLink
              to="/"
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
              end
            >
              首页
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              项目
            </NavLink>
            <NavLink
              to="/team"
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              团队
            </NavLink>
            <NavLink
              to="/reports"
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              报告
            </NavLink>
          </nav>
        </div>
        <div className={styles.headerRight}>
          <NotificationCenter />
          <div className={styles.userInfo}>
            <div className={styles.avatar}>{user?.charAt(0).toUpperCase()}</div>
            <span className={styles.userName}>{user?.split('@')[0]}</span>
          </div>
          <button onClick={onLogout} className={styles.logoutBtn}>退出</button>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
