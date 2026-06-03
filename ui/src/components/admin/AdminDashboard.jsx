import './AdminDashboard.css'

const STAT_ITEMS = [
  { key: 'total', label: '총 주문' },
  { key: 'pending', label: '주문 접수' },
  { key: 'inPreparation', label: '제조 중' },
  { key: 'completed', label: '제조 완료' },
]

export default function AdminDashboard({ summary }) {
  return (
    <section className="page-section admin-dashboard" aria-labelledby="dashboard-title">
      <h2 id="dashboard-title" className="section-title">
        관리자 대시보드
      </h2>
      <div className="section-panel">
        <div className="dashboard-grid">
          {STAT_ITEMS.map(({ key, label }) => (
            <article key={key} className="dashboard-stat-card">
              <p className="dashboard-stat-label">{label}</p>
              <p className="dashboard-stat-value">{summary[key]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
