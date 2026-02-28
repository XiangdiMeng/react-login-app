import { useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
// import { TrendingUp, TrendingDown, Download, Calendar } from 'lucide-react'
import styles from './ReportsPage.module.css'

export default function ReportsPage() {
  const [timeRange, setTimeRange] = useState('week')

  // 模拟数据
  const trafficData = [
    { name: '周一', 访问量: 4000, 独立访客: 2400 },
    { name: '周二', 访问量: 3000, 独立访客: 1398 },
    { name: '周三', 访问量: 2000, 独立访客: 9800 },
    { name: '周四', 访问量: 2780, 独立访客: 3908 },
    { name: '周五', 访问量: 1890, 独立访客: 4800 },
    { name: '周六', 访问量: 2390, 独立访客: 3800 },
    { name: '周日', 访问量: 3490, 独立访客: 4300 }
  ]

  const conversionData = [
    { month: '1月', 转化率: 2.1, 目标: 2.5 },
    { month: '2月', 转化率: 2.8, 目标: 2.5 },
    { month: '3月', 转化率: 3.2, 目标: 3.0 },
    { month: '4月', 转化率: 2.9, 目标: 3.0 },
    { month: '5月', 转化率: 3.5, 目标: 3.5 },
    { month: '6月', 转化率: 4.1, 目标: 3.5 }
  ]

  const deviceData = [
    { name: '桌面端', value: 55, color: '#667eea' },
    { name: '移动端', value: 35, color: '#764ba2' },
    { name: '平板', value: 10, color: '#f093fb' }
  ]

  const sourceData = [
    { name: '直接访问', value: 30, color: '#4facfe' },
    { name: '搜索引擎', value: 40, color: '#00f2fe' },
    { name: '社交媒体', value: 20, color: '#667eea' },
    { name: '其他', value: 10, color: '#764ba2' }
  ]

  const kpis = [
    {
      label: '总访问量',
      value: '1,234,567',
      change: 12.5,
      positive: true,
      icon: '👥'
    },
    {
      label: '转化率',
      value: '3.8%',
      change: 8.3,
      positive: true,
      icon: '📈'
    },
    {
      label: '平均停留时间',
      value: '4:32',
      change: -2.1,
      positive: false,
      icon: '⏱️'
    },
    {
      label: '跳出率',
      value: '32.5%',
      change: -5.4,
      positive: true,
      icon: '📊'
    }
  ]

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className={styles.tooltip}>
          <p className={styles.tooltipLabel}>{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className={styles.tooltipValue} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className={styles.reportsPage}>
      <div className={styles.header}>
        <div>
          <h1>📊 数据报告</h1>
          <p>查看项目数据和统计报告</p>
        </div>
        <div className={styles.headerActions}>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className={styles.timeSelect}
          >
            <option value="week">最近7天</option>
            <option value="month">最近30天</option>
            <option value="quarter">最近90天</option>
          </select>
          <button className={styles.exportBtn}>
            ⬇️
            导出报告
          </button>
        </div>
      </div>

      {/* KPI卡片 */}
      <div className={styles.kpiGrid}>
        {kpis.map((kpi, index) => (
          <div key={index} className={styles.kpiCard}>
            <div className={styles.kpiIcon}>{kpi.icon}</div>
            <div className={styles.kpiContent}>
              <p className={styles.kpiLabel}>{kpi.label}</p>
              <p className={styles.kpiValue}>{kpi.value}</p>
              <div className={`${styles.kpiChange} ${kpi.positive ? styles.positive : styles.negative}`}>
                {kpi.positive ? '📈' : '📉'}
                <span>{Math.abs(kpi.change)}%</span>
                <span className={styles.kpiChangeLabel}>vs 上周</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 图表区域 */}
      <div className={styles.chartsGrid}>
        {/* 流量趋势图 */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>流量趋势</h3>
            <select className={styles.miniSelect}>
              <option>访问量</option>
              <option>独立访客</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#999" fontSize={12} />
              <YAxis stroke="#999" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="访问量"
                stroke="#667eea"
                strokeWidth={3}
                dot={{ fill: '#667eea', r: 5 }}
                activeDot={{ r: 7 }}
              />
              <Line
                type="monotone"
                dataKey="独立访客"
                stroke="#764ba2"
                strokeWidth={3}
                dot={{ fill: '#764ba2', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 转化率趋势 */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>转化率趋势</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#999" fontSize={12} />
              <YAxis stroke="#999" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="转化率" fill="#667eea" radius={[8, 8, 0, 0]} />
              <Bar dataKey="目标" fill="#e0e0e0" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 设备分布 */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>设备分布</h3>
          </div>
          <div className={styles.pieChartWrapper}>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.pieLegend}>
              {deviceData.map((item, index) => (
                <div key={index} className={styles.legendItem}>
                  <div
                    className={styles.legendDot}
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                  <strong>{item.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 流量来源 */}
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3>流量来源</h3>
          </div>
          <div className={styles.pieChartWrapper}>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className={styles.pieLegend}>
              {sourceData.map((item, index) => (
                <div key={index} className={styles.legendItem}>
                  <div
                    className={styles.legendDot}
                    style={{ backgroundColor: item.color }}
                  />
                  <span>{item.name}</span>
                  <strong>{item.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 数据表格 */}
      <div className={styles.tableCard}>
        <div className={styles.chartHeader}>
          <h3>详细数据</h3>
          <button className={styles.tableExportBtn}>
            ⬇️
            导出CSV
          </button>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>日期</th>
              <th>访问量</th>
              <th>独立访客</th>
              <th>页面浏览</th>
              <th>跳出率</th>
              <th>平均停留</th>
            </tr>
          </thead>
          <tbody>
            {trafficData.map((row, index) => (
              <tr key={index}>
                <td>{row.name}</td>
                <td>{row.访问量.toLocaleString()}</td>
                <td>{row.独立访客.toLocaleString()}</td>
                <td>{(row.访问量 * 2.5).toFixed(0)}</td>
                <td>{(30 + Math.random() * 10).toFixed(1)}%</td>
                <td>{3 + Math.floor(Math.random() * 3)}:{Math.floor(Math.random() * 60).toString().padStart(2, '0')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
