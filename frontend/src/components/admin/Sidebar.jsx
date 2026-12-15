import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const [expandido, setExpandido] = useState(true);

  function alterarSidebar() {
    setExpandido(!expandido);
  }

  return (
    <aside className={`admin-sidebar ${expandido ? "expanded" : "collapsed"}`}>
      {/**encabezado */}
      <div className="sidebar-header">
        {expandido && <h2>MarketYa</h2>}

        <button
          className="sidebar-toggle"
          onClick={alterarSidebar}
          aria-label="Contraer o expandir menú"
        >
          <i className="bi bi-list"></i>
        </button>
      </div>

      {/**navegacion */}
      <nav className="sidebar-nav">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <i className="bi bi-grid"></i>
          {expandido && <span>Dashboard</span>}
        </NavLink>

        <NavLink
          to="/admin/inventario"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "active" : ""}`
          }
        >
          <i className="bi bi-box-seam"></i>
          {expandido && <span>Inventario</span>}
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
