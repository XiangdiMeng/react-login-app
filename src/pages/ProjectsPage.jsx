import { useState } from 'react'
// import { FolderOpen, Plus, Search, Filter, MoreVertical } from 'lucide-react'
import styles from './ProjectsPage.module.css'

export default function ProjectsPage() {
  const [projects, setProjects] = useState([
    { id: 1, name: '电商平台重构', description: '使用React和Node.js重构现有电商平台', status: '进行中', progress: 65, members: 8, dueDate: '2026-03-15', priority: 'high' },
    { id: 2, name: '移动端APP开发', description: '开发iOS和Android原生应用', status: '进行中', progress: 40, members: 5, dueDate: '2026-04-20', priority: 'medium' },
    { id: 3, name: '数据分析系统', description: '构建实时数据分析和可视化平台', status: '已完成', progress: 100, members: 4, dueDate: '2026-02-10', priority: 'low' },
    { id: 4, name: 'API接口优化', description: '优化后端API性能和安全性', status: '待开始', progress: 0, members: 3, dueDate: '2026-05-01', priority: 'high' },
    { id: 5, name: '用户反馈系统', description: '实现用户反馈收集和处理系统', status: '进行中', progress: 25, members: 6, dueDate: '2026-03-30', priority: 'medium' }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showNewProjectModal, setShowNewProjectModal] = useState(false)

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || project.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case '已完成': return '#4caf50'
      case '进行中': return '#2196f3'
      case '待开始': return '#ff9800'
      case '已延期': return '#f44336'
      default: return '#999'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#f44336'
      case 'medium': return '#ff9800'
      case 'low': return '#4caf50'
      default: return '#999'
    }
  }

  return (
    <div className={styles.projectsPage}>
      <div className={styles.header}>
        <div>
          <h1>📁 项目管理</h1>
          <p>管理和跟踪所有项目进度</p>
        </div>
        <button
          className={styles.newProjectBtn}
          onClick={() => setShowNewProjectModal(true)}
        >
          ➕ 新建项目
        </button>
      </div>

      <div className={styles.controls}>
        <div className={styles.searchBox}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="搜索项目..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <div className={styles.filters}>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="all">所有状态</option>
            <option value="进行中">进行中</option>
            <option value="已完成">已完成</option>
            <option value="待开始">待开始</option>
          </select>
        </div>
      </div>

      <div className={styles.projectsGrid}>
        {filteredProjects.map(project => (
          <div key={project.id} className={styles.projectCard}>
            <div className={styles.cardHeader}>
              <div className={styles.priorityBadge} style={{ backgroundColor: getPriorityColor(project.priority) }}>
                {project.priority === 'high' ? '高' : project.priority === 'medium' ? '中' : '低'}
              </div>
              <button className={styles.moreBtn}>
                ···
              </button>
            </div>
            <h3 className={styles.projectName}>{project.name}</h3>
            <p className={styles.projectDesc}>{project.description}</p>
            <div className={styles.projectMeta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>状态:</span>
                <span
                  className={styles.statusBadge}
                  style={{ backgroundColor: getStatusColor(project.status) + '20', color: getStatusColor(project.status) }}
                >
                  {project.status}
                </span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>团队:</span>
                <span className={styles.metaValue}>{project.members} 人</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>截止:</span>
                <span className={styles.metaValue}>{project.dueDate}</span>
              </div>
            </div>
            <div className={styles.progressSection}>
              <div className={styles.progressHeader}>
                <span className={styles.progressLabel}>进度</span>
                <span className={styles.progressValue}>{project.progress}%</span>
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${project.progress}%`, backgroundColor: getStatusColor(project.status) }}
                />
              </div>
            </div>
            <div className={styles.teamAvatars}>
              {Array.from({ length: Math.min(project.members, 5) }).map((_, i) => (
                <div
                  key={i}
                  className={styles.avatar}
                  style={{ backgroundColor: `hsl(${i * 60}, 70%, 60%)` }}
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
              {project.members > 5 && (
                <div className={styles.avatarMore}>+{project.members - 5}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {showNewProjectModal && (
        <div className={styles.modalOverlay} onClick={() => setShowNewProjectModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>新建项目</h2>
            <form onSubmit={(e) => {
              e.preventDefault()
              alert('项目创建成功！')
              setShowNewProjectModal(false)
            }}>
              <div className={styles.formGroup}>
                <label>项目名称</label>
                <input type="text" required placeholder="输入项目名称" />
              </div>
              <div className={styles.formGroup}>
                <label>项目描述</label>
                <textarea required placeholder="输入项目描述" rows={3} />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>优先级</label>
                  <select>
                    <option value="high">高</option>
                    <option value="medium">中</option>
                    <option value="low">低</option>
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>截止日期</label>
                  <input type="date" required />
                </div>
              </div>
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setShowNewProjectModal(false)}>取消</button>
                <button type="submit" className={styles.primaryBtn}>创建项目</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
