export default function SimpleProjectsPage() {
  return (
    <div style={{ padding: '30px', background: '#f5f7fa', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>📁 项目管理</h1>
      <p style={{ color: '#666', marginBottom: '30px' }}>管理和跟踪所有项目进度</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>电商平台重构</h3>
          <p style={{ margin: '0 0 15px 0', color: '#666', fontSize: '14px' }}>使用React和Node.js重构现有电商平台</p>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <span style={{ background: '#2196f3', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}>进行中</span>
            <span style={{ background: '#f44336', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}>高优先级</span>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '13px' }}>
              <span>进度</span>
              <span>65%</span>
            </div>
            <div style={{ height: '8px', background: '#f0f0f0', borderRadius: '10px' }}>
              <div style={{ height: '100%', background: '#2196f3', borderRadius: '10px', width: '65%' }}></div>
            </div>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>移动端APP开发</h3>
          <p style={{ margin: '0 0 15px 0', color: '#666', fontSize: '14px' }}>开发iOS和Android原生应用</p>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <span style={{ background: '#2196f3', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}>进行中</span>
            <span style={{ background: '#ff9800', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}>中优先级</span>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '13px' }}>
              <span>进度</span>
              <span>40%</span>
            </div>
            <div style={{ height: '8px', background: '#f0f0f0', borderRadius: '10px' }}>
              <div style={{ height: '100%', background: '#2196f3', borderRadius: '10px', width: '40%' }}></div>
            </div>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>数据分析系统</h3>
          <p style={{ margin: '0 0 15px 0', color: '#666', fontSize: '14px' }}>构建实时数据分析和可视化平台</p>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <span style={{ background: '#4caf50', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}>已完成</span>
            <span style={{ background: '#4caf50', color: 'white', padding: '4px 10px', borderRadius: '6px', fontSize: '12px' }}>低优先级</span>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '13px' }}>
              <span>进度</span>
              <span>100%</span>
            </div>
            <div style={{ height: '8px', background: '#f0f0f0', borderRadius: '10px' }}>
              <div style={{ height: '100%', background: '#4caf50', borderRadius: '10px', width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
