import { NavLink, Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import Lidlarhisob from "../components/reports/Lidlar";
import Jiringhisob from "../components/reports/Qongiroqlar";
import Smshisob from "../components/reports/smslar";
import Tarketganhisob from "../components/reports/tarkEtganlar";
import Worklyhisob from "../components/reports/Workly";
import Darslar from "../components/reports/Darslar";
import Konversiya from "../components/reports/Konversiya";

const reportMenuItems = [
  { path: "/reports/konversiya", label: "Konversiya", icon: "fa-solid fa-arrow-trend-up" },
  { path: "/reports/darslar", label: "Darslar", icon: "fa-solid fa-chalkboard-user" },
  { path: "/reports/lidlar", label: "Lidlar", icon: "fa-solid fa-users-viewfinder" },
  { path: "/reports/tarketganlar", label: "Tark etganlar", icon: "fa-solid fa-person-walking-arrow-right" },
  { path: "/reports/workly", label: "Workly", icon: "fa-solid fa-briefcase" },
  { path: "/reports/smslar", label: "SMSlar", icon: "fa-regular fa-envelope" },
  { path: "/reports/qongiroqlar", label: "Qo'ng'iroqlar", icon: "fa-solid fa-phone" },
];

function Reports() {
  const location = useLocation();
  return (
    <div className="d-flex" style={{ minHeight: 'calc(100vh - 60px)', background: '#f8fafc' }}>
      {/* Left Sidebar */}
      <div className="bg-white border-end" style={{ width: '220px', flexShrink: 0, padding: '16px 0' }}>
        <div className="px-3 mb-3">
          <span className="text-muted fw-semibold" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Hisobotlar</span>
        </div>
        {reportMenuItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `d-flex align-items-center gap-2 px-3 py-2 text-decoration-none ${isActive ? 'text-primary bg-primary bg-opacity-10 fw-medium' : 'text-muted'}`
            }
            style={{ fontSize: '14px', transition: 'background 0.15s' }}
          >
            <i className={item.icon} style={{ width: '16px' }}></i>
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* Content */}
      <div className="flex-grow-1 overflow-auto">
        <Routes>
          <Route index element={<Navigate to="konversiya" replace />} />
          <Route path="konversiya" element={<Konversiya />} />
          <Route path="darslar" element={<Darslar />} />
          <Route path="lidlar" element={<Lidlarhisob />} />
          <Route path="tarketganlar" element={<Tarketganhisob />} />
          <Route path="workly" element={<Worklyhisob />} />
          <Route path="smslar" element={<Smshisob />} />
          <Route path="qongiroqlar" element={<Jiringhisob />} />
          {/* Legacy routes */}
          <Route path="konversiyahisob/konversiya" element={<Konversiya />} />
          <Route path="darshisob/kelish" element={<Darslar />} />
          <Route path="lidlarhisob/lidlar" element={<Lidlarhisob />} />
          <Route path="Tarketganhisob/chiqqanlar" element={<Tarketganhisob />} />
          <Route path="Worklyhisob/workly" element={<Worklyhisob />} />
          <Route path="Smshisob/sms" element={<Smshisob />} />
          <Route path="jiringhisob/qongiroq" element={<Jiringhisob />} />
        </Routes>
        <Outlet />
      </div>
    </div>
  );
}

export default Reports;
