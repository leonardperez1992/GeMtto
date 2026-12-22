import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveUser } from './redux/actions/user.action';
import Login from './views/Login';
import Registro from './views/Registro';
import Navbar from './components/Navbar';
import Inventario from './views/Inventario';
import InventarioUser from './views/InventarioUser';
import CreateInventary from './views/CreateInventary';
import ReporteService from './views/ReporteService';
import ActMtto from './views/ActMtto';
import CreateActMtto from './views/CreateActMtto';
import EditActMtto from './views/EditActMtto';
import CrearIps from './views/CrearIps';
import Reportes from './views/Reportes';
import Repuestos from './views/Repuestos';
import FirmarReportes from './views/FirmarReportes';
import ReportePdf from './views/ReportePdf';
import UpdateReporte from './views/UpdateReporte';
import HojaDeVida from './views/HojadeVida';
import VerPdf from './views/VerPdf';
import EditInventary from './views/EditInventary';
import HojaDeVidaUser from './views/HojadeVidaUser';
import FichasTecnicas from './views/FichasTecnicas';
import CreateFichaTecnica from './views/CreateFichaTecnica';
import EditFichaTecnica from './views/EditFichaTecnica';
import Ips from './views/Ips';
import Informes from './views/Informes';
import AlertasMtto from './views/AlertasMtto';
import HojaDeVidaQr from './views/HojaDeVidaQr';
import Cronograma from './views/Cronograma';
import Usuarios from './views/Usuarios';
import EditarIps from './views/EditarIps';
import DocumentosIps from './views/DocumentosIps';
import Calibraciones from './views/Calibraciones';
import CreateCalibracion from './views/CreateCalibracion';
import EditCalibracion from './views/EditCalibracion';
import CertificadoPdf from './views/CertificadoPdf';
import PatronesCalibracion from './views/PatronesCalibracion';

const AppShell = ({ children }) => {
  const user = useSelector((state) => state.user);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    try {
      return localStorage.getItem('gemtto_sidebar_collapsed') === 'true';
    } catch (e) {
      return false;
    }
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('gemtto_theme') === 'light' ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('gemtto_theme', theme);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleCollapse = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('gemtto_sidebar_collapsed', String(next));
      } catch (e) {}
      return next;
    });
  };

  const shellClasses = [
    'app-shell',
    user ? 'has-sidebar' : '',
    user && sidebarCollapsed ? 'sidebar-collapsed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={shellClasses}>
      <Navbar
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleCollapse}
        mobileOpen={mobileOpen}
        onToggleMobile={() => setMobileOpen((prev) => !prev)}
        onCloseMobile={() => setMobileOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="app-main">{children}</main>
    </div>
  );
};

const RouterContainer = () => {
  const [verify, setVerify] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      dispatch(saveUser(JSON.parse(user)));
    }
    setVerify(true);
  }, [dispatch]);

  if (!verify) {
    return null;
  }
  return (
    <React.StrictMode>
      <Router>
        <AppShell>
          <Routes>
          <Route exact path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/inventario" element={<Inventario />} />
          <Route path="/inventarioua" element={<Inventario />} />
          <Route path="/inventariouser" element={<InventarioUser />} />
          <Route path="/cronograma" element={<Cronograma />} />
          <Route path="/cronogramauser" element={<Cronograma />} />
          <Route path="/editarequipo" element={<EditInventary />} />
          <Route path="/hojadevida" element={<HojaDeVida />} />
          <Route path="/hojadevidausuario" element={<HojaDeVidaUser />} />
          <Route path="/hojadevidaqr" element={<HojaDeVidaQr />} />
          <Route path="/fichastecnicas" element={<FichasTecnicas />} />
          <Route path="/crearfichatecnica" element={<CreateFichaTecnica />} />
          <Route path="/editarfichatecnica" element={<EditFichaTecnica />} />
          <Route path="/createinventary" element={<CreateInventary />} />
          <Route path="/reporteService" element={<ReporteService />} />
          <Route path="/reporte" element={<ReportePdf />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/repuestos" element={<Repuestos />} />
          <Route path="/firmareportes" element={<FirmarReportes />} />
          <Route path="/editareporte" element={<UpdateReporte />} />
          <Route path="/actmtto" element={<ActMtto />} />
          <Route path="/createactmtto" element={<CreateActMtto />} />
          <Route path="/editaract" element={<EditActMtto />} />
          <Route path="/ips" element={<Ips />} />
          <Route path="/crearips" element={<CrearIps />} />
          <Route path="/editarips" element={<EditarIps />} />
          <Route path="/documentosips" element={<DocumentosIps />} />
          <Route path="/verpdf" element={<VerPdf />} />
          <Route path="/informes" element={<Informes />} />
          <Route path="/alertas" element={<AlertasMtto />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/calibraciones" element={<Calibraciones />} />
          <Route path="/crearcalibracion" element={<CreateCalibracion />} />
          <Route path="/editarcalibracion" element={<EditCalibracion />} />
          <Route path="/certificadocalibracion" element={<CertificadoPdf />} />
          <Route path="/patrones" element={<PatronesCalibracion />} />
          </Routes>
        </AppShell>
      </Router>
    </React.StrictMode>
  );
};

export default RouterContainer;
