import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import {
  FaClipboardList,
  FaFileAlt,
  FaFileMedical,
  FaExclamationTriangle,
  FaBoxes,
  FaFileInvoice,
  FaCogs,
  FaHospital,
  FaSignOutAlt,
  FaCalendarAlt,
  FaUsers,
  FaFolderOpen,
  FaBalanceScale,
  FaBars,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaUserCircle,
  FaSun,
  FaMoon
} from 'react-icons/fa';

function Navbar({
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onToggleMobile,
  onCloseMobile,
  theme = 'dark',
  onToggleTheme,
}) {
  const user = useSelector((state) => state.user);
  const location = useLocation();

  useEffect(() => {
    if (onCloseMobile) {
      onCloseMobile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const isAdmin = String(user?.rol || '').trim().toLowerCase() === 'admin';
  const homePath = isAdmin ? '/inventarioua' : '/inventariouser';

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = './login';
  };

  const isActive = (path) => location.pathname === path;

  const adminLinks = [
    { to: '/alertas', label: 'Alertas Mtto', icon: FaExclamationTriangle, isAlert: true },
    { to: '/inventarioua', label: 'Inventario', icon: FaBoxes },
    { to: '/cronograma', label: 'Cronograma', icon: FaCalendarAlt },
    { to: '/reportes', label: 'Reportes', icon: FaFileInvoice },
    { to: '/calibraciones', label: 'Calibraciones', icon: FaBalanceScale },
    { to: '/fichastecnicas', label: 'Ficha Téc.', icon: FaFileMedical },
    { to: '/actmtto', label: 'Act. Mtto', icon: FaClipboardList },
    { to: '/informes', label: 'Informes', icon: FaFileAlt },
    { to: '/repuestos', label: 'Repuestos', icon: FaCogs },
    { to: '/ips', label: 'IPS', icon: FaHospital },
    { to: '/usuarios', label: 'Usuarios', icon: FaUsers },
  ];

  const userLinks = [
    { to: '/inventariouser', label: 'Inventario', icon: FaBoxes },
    { to: '/cronogramauser', label: 'Cronograma', icon: FaCalendarAlt },
    { to: '/documentosips', label: 'Documentación', icon: FaFolderOpen },
    { to: '/calibraciones', label: 'Calibraciones', icon: FaBalanceScale },
  ];

  const navLinks = isAdmin ? adminLinks : userLinks;

  // Vista sin sesión (Login, Registro, QR público): barra superior mínima solo con el logo
  if (!user) {
    return (
      <header className="no-print navbar-guest">
        <Link to="/login" className="navbar-guest-logo">
          <img
            src={process.env.PUBLIC_URL + '/img/logoGemtto.png'}
            alt="GEMTTO"
            className="imagen"
          />
        </Link>
      </header>
    );
  }

  return (
    <>
      {/* Barra superior compacta solo para móvil/tablet */}
      <header className="mobile-topbar no-print">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onToggleMobile}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
        <Link to={homePath} className="mobile-topbar-logo">
          <img
            src={process.env.PUBLIC_URL + '/img/logoGemtto.png'}
            alt="GEMTTO"
            className="imagen"
          />
        </Link>
        <div style={{ width: '38px' }} />
      </header>

      {/* Fondo oscuro al abrir el menú lateral en móvil */}
      {mobileOpen && (
        <div
          className="sidebar-backdrop no-print"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Barra de tareas / navegación vertical fija a la izquierda */}
      <aside
        className={`sidebar no-print ${collapsed ? 'is-collapsed' : ''} ${
          mobileOpen ? 'is-open' : ''
        }`}
        aria-label="Menú principal"
      >
        <div className="sidebar-header">
          <Link to={homePath} className="sidebar-logo-link" title="GEMTTO">
            <img
              src={process.env.PUBLIC_URL + '/img/logoGemtto.png'}
              alt="GEMTTO"
              className="sidebar-logo"
            />
          </Link>

          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={onToggleCollapse}
            title={collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
            aria-label={collapsed ? 'Expandir barra lateral' : 'Contraer barra lateral'}
          >
            {collapsed ? <FaChevronRight size={13} /> : <FaChevronLeft size={13} />}
          </button>

          <button
            type="button"
            className="sidebar-close-mobile-btn"
            onClick={onCloseMobile}
            aria-label="Cerrar menú"
          >
            <FaTimes size={16} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul className="sidebar-list">
            {navLinks.map(({ to, label, icon: Icon, isAlert }) => {
              const active = isActive(to);
              const classes = [
                'sidebar-link',
                active ? 'is-active' : '',
                isAlert ? 'is-alert' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <li key={to} className="sidebar-item">
                  <Link
                    to={to}
                    className={classes}
                    title={label}
                    onClick={onCloseMobile}
                  >
                    <span className="sidebar-icon">
                      <Icon size={16} />
                    </span>
                    <span className="sidebar-label">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="sidebar-footer">
          {!collapsed && user?.name && (
            <div className="sidebar-user" title={user.name}>
              <FaUserCircle size={20} className="sidebar-user-icon" />
              <div className="sidebar-user-info">
                <span className="sidebar-user-name">{user.name}</span>
                <span className="sidebar-user-role">
                  {isAdmin ? 'Administrador' : 'Usuario'}
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            className={`sidebar-theme-btn ${theme === 'light' ? 'is-light' : 'is-dark'}`}
            title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            <span className="sidebar-icon sidebar-theme-icon">
              {theme === 'dark' ? <FaSun size={15} /> : <FaMoon size={15} />}
            </span>
            <span className="sidebar-label">
              {theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
            </span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="sidebar-logout-btn"
            title="Salir"
          >
            <span className="sidebar-icon">
              <FaSignOutAlt size={16} />
            </span>
            <span className="sidebar-label">Salir</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
