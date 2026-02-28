import { useState, useEffect } from 'react'
// import { Bell, X, Check, Trash2 } from 'lucide-react'
import styles from './NotificationCenter.module.css'

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState([
    { id: 1, title: '新任务分配', message: '你被分配到"电商平台重构"项目', type: 'task', time: '5分钟前', read: false },
    { id: 2, title: '项目更新', message: '"移动端APP开发"项目进度已更新至40%', type: 'project', time: '15分钟前', read: false },
    { id: 3, title: '团队邀请', message: '张三邀请你加入"数据分析系统"项目', type: 'invite', time: '1小时前', read: true },
    { id: 4, title: '系统通知', message: '系统将于今晚22:00-23:00进行维护', type: 'system', time: '2小时前', read: false },
    { id: 5, title: '消息提醒', message: '李四给你发送了一条消息', type: 'message', time: '3小时前', read: true }
  ])

  const [isOpen, setIsOpen] = useState(false)
  const [filter, setFilter] = useState('all')

  const unreadCount = notifications.filter(n => !n.read).length

  const getIcon = (type) => {
    switch (type) {
      case 'task': return '📋'
      case 'project': return '📊'
      case 'invite': return '👥'
      case 'system': return '⚙️'
      case 'message': return '💬'
      default: return '🔔'
    }
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'task': return '#667eea'
      case 'project': return '#764ba2'
      case 'invite': return '#4caf50'
      case 'system': return '#ff9800'
      case 'message': return '#2196f3'
      default: return '#999'
    }
  }

  const markAsRead = (id) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read
    if (filter === 'read') return n.read
    return true
  })

  return (
    <div className={styles.notificationCenter}>
      <button
        className={styles.notificationBtn}
        onClick={() => setIsOpen(!isOpen)}
      >
        🔔
        {unreadCount > 0 && (
          <span className={styles.badge}>{unreadCount > 99 ? '99+' : unreadCount}</span>
        )}
      </button>

      {isOpen && (
        <>
          <div className={styles.overlay} onClick={() => setIsOpen(false)} />
          <div className={styles.dropdown}>
            <div className={styles.header}>
              <h3>通知</h3>
              <div className={styles.actions}>
                <button onClick={markAllAsRead} className={styles.actionBtn}>
                  ✓
                  全部已读
                </button>
                <button onClick={clearAll} className={styles.actionBtn}>
                  🗑️
                  清空
                </button>
              </div>
            </div>

            <div className={styles.filters}>
              <button
                className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
                onClick={() => setFilter('all')}
              >
                全部
              </button>
              <button
                className={`${styles.filterBtn} ${filter === 'unread' ? styles.active : ''}`}
                onClick={() => setFilter('unread')}
              >
                未读
              </button>
              <button
                className={`${styles.filterBtn} ${filter === 'read' ? styles.active : ''}`}
                onClick={() => setFilter('read')}
              >
                已读
              </button>
            </div>

            <div className={styles.list}>
              {filteredNotifications.length === 0 ? (
                <div className={styles.empty}>
                  🔔
                  <p>暂无通知</p>
                </div>
              ) : (
                filteredNotifications.map(notification => (
                  <div
                    key={notification.id}
                    className={`${styles.item} ${!notification.read ? styles.unread : ''}`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div
                      className={styles.itemIcon}
                      style={{ backgroundColor: getTypeColor(notification.type) + '20' }}
                    >
                      <span>{getIcon(notification.type)}</span>
                    </div>
                    <div className={styles.itemContent}>
                      <div className={styles.itemHeader}>
                        <span className={styles.itemTitle}>{notification.title}</span>
                        <span className={styles.itemTime}>{notification.time}</span>
                      </div>
                      <p className={styles.itemMessage}>{notification.message}</p>
                    </div>
                    <button
                      className={styles.deleteBtn}
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteNotification(notification.id)
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
