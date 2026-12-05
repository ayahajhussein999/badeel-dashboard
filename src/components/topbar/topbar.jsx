function Topbar() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Training Dashboard</p>
        <h1>Furniture Store</h1>
      </div>

      <div className="admin-chip">
        <span className="admin-avatar">A</span>

        <div>
          <strong>Admin</strong>
          <small>Student Project</small>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
