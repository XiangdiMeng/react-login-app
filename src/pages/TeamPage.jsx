import { useState } from 'react'
// import { Users, UserPlus, Mail, Phone, MapPin, Calendar, Shield } from 'lucide-react'
import styles from './TeamPage.module.css'

export default function TeamPage() {
  const [members, setMembers] = useState([
    { id: 1, name: '张三', email: 'zhangsan@example.com', role: '项目经理', department: '产品部', status: 'online', projects: 5, avatar: 'Z', joinDate: '2025-01-15' },
    { id: 2, name: '李四', email: 'lisi@example.com', role: '前端开发', department: '技术部', status: 'online', projects: 3, avatar: 'L', joinDate: '2025-02-20' },
    { id: 3, name: '王五', email: 'wangwu@example.com', role: '后端开发', department: '技术部', status: 'away', projects: 4, avatar: 'W', joinDate: '2025-01-08' },
    { id: 4, name: '赵六', email: 'zhaoliu@example.com', role: 'UI设计师', department: '设计部', status: 'offline', projects: 2, avatar: 'Z', joinDate: '2025-03-10' },
    { id: 5, name: '孙七', email: 'sunqi@example.com', role: '测试工程师', department: '质量部', status: 'online', projects: 6, avatar: 'S', joinDate: '2024-12-01' },
    { id: 6, name: '周八', email: 'zhouba@example.com', role: 'DevOps', department: '运维部', status: 'online', projects: 4, avatar: 'Z', joinDate: '2025-02-28' }
  ])

  const [showInviteModal, setShowInviteModal] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#4caf50'
      case 'away': return '#ff9800'
      case 'offline': return '#999'
      default: return '#999'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'online': return '在线'
      case 'away': return '离开'
      case 'offline': return '离线'
      default: return '未知'
    }
  }

  const departmentStats = [
    { name: '技术部', count: 12, color: '#667eea' },
    { name: '产品部', count: 5, color: '#764ba2' },
    { name: '设计部', count: 4, color: '#f093fb' },
    { name: '质量部', count: 6, color: '#4facfe' },
    { name: '运维部', count: 3, color: '#00f2fe' }
  ]

  return (
    <div className={styles.teamPage}>
      <div className={styles.header}>
        <div>
          <h1>👥 团队管理</h1>
          <p>管理团队成员和权限</p>
        </div>
        <button
          className={styles.inviteBtn}
          onClick={() => setShowInviteModal(true)}
        >
          ➕
          邀请成员
        </button>
      </div>

      <div className={styles.stats}>
        {departmentStats.map((dept, index) => (
          <div key={index} className={styles.statCard}>
            <div
              className={styles.statDot}
              style={{ backgroundColor: dept.color }}
            />
            <div className={styles.statInfo}>
              <p className={styles.statName}>{dept.name}</p>
              <p className={styles.statCount}>{dept.count} 成员</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.membersGrid}>
        {members.map(member => (
          <div key={member.id} className={styles.memberCard}>
            <div className={styles.cardHeader}>
              <div className={styles.avatarWrapper}>
                <div className={styles.avatar}>{member.avatar}</div>
                <div
                  className={styles.statusDot}
                  style={{ backgroundColor: getStatusColor(member.status) }}
                  title={getStatusText(member.status)}
                />
              </div>
              <button className={styles.moreBtn} onClick={() => setSelectedMember(member)}>
                ···
              </button>
            </div>
            <h3 className={styles.memberName}>{member.name}</h3>
            <p className={styles.memberRole}>{member.role}</p>
            <div className={styles.memberInfo}>
              <div className={styles.infoItem}>
                🛡️
                <span>{member.department}</span>
              </div>
              <div className={styles.infoItem}>
                📧
                <span>{member.email}</span>
              </div>
              <div className={styles.infoItem}>
                📅
                <span>加入于 {member.joinDate}</span>
              </div>
            </div>
            <div className={styles.memberStats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>{member.projects}</span>
                <span className={styles.statLabel}>参与项目</span>
              </div>
            </div>
            <button
              className={styles.viewProfileBtn}
              onClick={() => setSelectedMember(member)}
            >
              查看详情
            </button>
          </div>
        ))}
      </div>

      {/* 邀请成员模态框 */}
      {showInviteModal && (
        <div className={styles.modalOverlay} onClick={() => setShowInviteModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h2>邀请新成员</h2>
            <form onSubmit={(e) => {
              e.preventDefault()
              alert('邀请已发送！')
              setShowInviteModal(false)
            }}>
              <div className={styles.formGroup}>
                <label>邮箱地址</label>
                <input type="email" required placeholder="输入邮箱地址" />
              </div>
              <div className={styles.formGroup}>
                <label>姓名</label>
                <input type="text" required placeholder="输入姓名" />
              </div>
              <div className={styles.formGroup}>
                <label>角色</label>
                <select required>
                  <option value="">选择角色</option>
                  <option value="developer">开发工程师</option>
                  <option value="designer">设计师</option>
                  <option value="manager">项目经理</option>
                  <option value="tester">测试工程师</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>部门</label>
                <select required>
                  <option value="">选择部门</option>
                  <option value="tech">技术部</option>
                  <option value="product">产品部</option>
                  <option value="design">设计部</option>
                  <option value="qa">质量部</option>
                </select>
              </div>
              <div className={styles.modalActions}>
                <button type="button" onClick={() => setShowInviteModal(false)}>取消</button>
                <button type="submit" className={styles.primaryBtn}>发送邀请</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 成员详情模态框 */}
      {selectedMember && (
        <div className={styles.modalOverlay} onClick={() => setSelectedMember(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.detailHeader}>
              <div className={styles.detailAvatar}>{selectedMember.avatar}</div>
              <div className={styles.detailInfo}>
                <h2>{selectedMember.name}</h2>
                <p>{selectedMember.role} · {selectedMember.department}</p>
              </div>
            </div>
            <div className={styles.detailContent}>
              <div className={styles.detailSection}>
                <h4>联系方式</h4>
                <div className={styles.contactItem}>
                  📧
                  <span>{selectedMember.email}</span>
                </div>
                <div className={styles.contactItem}>
                  📞
                  <span>+86 138 0000 0000</span>
                </div>
                <div className={styles.contactItem}>
                  📍
                  <span>中国 · 北京</span>
                </div>
              </div>
              <div className={styles.detailSection}>
                <h4>工作信息</h4>
                <p>加入时间: {selectedMember.joinDate}</p>
                <p>参与项目: {selectedMember.projects} 个</p>
                <p>当前状态: {getStatusText(selectedMember.status)}</p>
              </div>
            </div>
            <div className={styles.modalActions}>
              <button onClick={() => setSelectedMember(null)}>关闭</button>
              <button className={styles.primaryBtn}>发送消息</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
