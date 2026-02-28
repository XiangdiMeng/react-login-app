export default function TestDashboard() {
  console.log('✅ TestDashboard 组件被渲染了！！！')
  return (
    <div style={{ background: 'orange', padding: '50px', border: '5px solid red' }}>
      <h1>🎯 这是首页内容</h1>
      <p>如果你能看到这个橙色背景和红色边框，说明Dashboard正在渲染！</p>
      <p>当前时间: {new Date().toLocaleString()}</p>
    </div>
  )
}
