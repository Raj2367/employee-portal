const departments = [
  ["Engineering", 96, "38.7%", "blue"],
  ["Product & Design", 44, "17.7%", "teal"],
  ["Customer Success", 38, "15.3%", "cyan"],
  ["Sales & Marketing", 34, "13.7%", "green"],
  ["Finance & Legal", 22, "8.9%", "lavender"],
  ["People & Operations", 14, "5.6%", "aqua"],
] as const;

export function DashboardPage() {
  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Welcome back, Elena</h1>
          <p>▣ &nbsp; Thursday, December 31, 2026</p>
        </div>
        <button className="primary-button">♙&nbsp; Add Employee</button>
      </div>
      <section className="stats-grid">
        <Stat
          title="Total Employees"
          value="248"
          note="+6 this month"
          tone="blue"
        />
        <Stat
          title="Active Employees"
          value="214"
          note="86.3% of roster"
          tone="green"
        />
        <Stat
          title="Employees on Leave"
          value="18"
          note="4 maternity, 14 PTO"
          tone="cyan"
        />
        <Stat
          title="Notice Period"
          value="9"
          note="3.6% of roster"
          tone="yellow"
        />
      </section>
      <section className="analytics-grid">
        <div className="panel department-panel">
          <PanelHeading
            title="Employees by Department"
            subtitle="Headcount distribution across 6 active departments"
            badge="248 Total"
          />
          <div className="department-list">
            {departments.map(([name, count, percentage, tone]) => (
              <div className="department-row" key={name}>
                <div className="row-label">
                  <span>{name}</span>
                  <span>
                    {count} &nbsp;({percentage})
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${tone}`}
                    style={{ width: percentage }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="panel status-panel">
          <PanelHeading
            title="Employee Status Distribution"
            subtitle="Current workforce availability breakdown"
          />
          <div className="donut-area">
            <div className="donut">
              <div>
                <strong>248</strong>
                <small>Total</small>
              </div>
            </div>
            <div className="legend">
              <Legend color="green" label="Active" value="214" />
              <Legend color="cyan" label="On Leave" value="18" />
              <Legend color="orange" label="Notice Period" value="9" />
              <Legend color="blue" label="Probation & Sabbatical" value="7" />
            </div>
          </div>
        </div>
      </section>
      <div className="search-panel">
        <span className="search-icon">⌕</span>
        <span>Search by employee name, ID, email or phone...</span>
        <button className="filter-button">☷ &nbsp; Filters</button>
        <button className="clear-button">Clear Filters</button>
      </div>
    </div>
  );
}

function Stat({
  title,
  value,
  note,
  tone,
}: {
  title: string;
  value: string;
  note: string;
  tone: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <span className={`stat-icon ${tone}`}>♙</span>
      </div>
      <div className="stat-bottom">
        <strong>{value}</strong>
        <small className={tone === "green" ? "pill" : ""}>{note}</small>
      </div>
    </div>
  );
}
function PanelHeading({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle: string;
  badge?: string;
}) {
  return (
    <div className="panel-heading">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      {badge && <span className="badge">{badge}</span>}
    </div>
  );
}
function Legend({
  color,
  label,
  value,
}: {
  color: string;
  label: string;
  value: string;
}) {
  return (
    <div>
      <span className={`legend-dot ${color}`} />
      {label}
      <strong>{value}</strong>
    </div>
  );
}
