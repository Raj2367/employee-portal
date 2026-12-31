import { NavLink, Outlet, useLocation } from "react-router-dom";

const navigation = [
  { label: "Dashboard", path: "/dashboard", icon: "▦" },
  { label: "Employees", path: "/employees", icon: "♟" },
  { label: "Import Employees", path: "/import-employees", icon: "⇧" },
  { label: "Export Employees", path: "/export-employees", icon: "⇩" },
];

export function PortalLayout() {
  const location = useLocation();
  const currentPage =
    navigation.find((item) => item.path === location.pathname)?.label ??
    "Dashboard";

  return (
    <div className="portal-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">▣</span>
          <span>PeopleCore HR</span>
        </div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Portal</span>
            <span>›</span>
            <strong>{currentPage}</strong>
          </div>
          <div className="profile">
            <span className="avatar">ER</span>
            <span>
              <strong>Elena Rostova</strong>
              <small>HR Administrator</small>
            </span>
            <span className="chevron">⌄</span>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
