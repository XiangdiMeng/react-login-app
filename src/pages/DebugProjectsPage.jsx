import React from 'react'

export default function DebugProjectsPage() {
  console.log('DebugProjectsPage 渲染了！')
  return React.createElement('div', { style: { padding: '50px', background: 'yellow' } },
    React.createElement('h1', null, '⚠️ 这是项目页面'),
    React.createElement('p', null, '如果你能看到这个黄色背景和文字，说明组件正在渲染'),
    React.createElement('p', null, '当前时间:', new Date().toLocaleString())
  )
}
