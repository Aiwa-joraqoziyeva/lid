import { NavLink, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Arxiv from "../components/settings/Arxiv";
import Holidays from "../components/settings/Holidays";
import Rooms from "../components/settings/Rooms";
import UmumiySozlamalar from "../components/settings/UmumiySozlamalar";
import Leftgroup from "../components/settings/Leftgroup";
import Imtihonlid from "../components/settings/Imtihonlid";
import Check from "../components/settings/Check";
import STolovlar from "../components/settings/Tolovlar";
import CenterAutomation from "../components/settings/Kurslar";
import Billing from "../components/settings/Biling";
import Exams from "../components/settings/Exams";
// import { employeesPage as EmployeesPage } from "../components/settings/employees/employeesPage";
// import EmployeesPageComp from "../components/settings/employees/employeesPage";

const settingsMenu = [
  { label: "Ofis sozlamalari", type: "header" },
  { path: "/settings/umumiysozlamalar", label: "Umumiy sozlamalar", icon: "fa-solid fa-sliders" },
  { path: "/settings/xonalar", label: "Xonalar", icon: "fa-solid fa-door-open" },
  { path: "/settings/kurslar", label: "Kurslar", icon: "fa-solid fa-book" },
  { path: "/staff", label: "Xodimlar", icon: "fa-solid fa-users" },
  { path: "/settings/bayram-kunlari", label: "Bayram kunlari", icon: "fa-regular fa-calendar" },
  { path: "/settings/arxiv", label: "Arxiv", icon: "fa-solid fa-box-archive" },
  { path: "/settings/tarketganlar", label: "Guruhni tark etganlar", icon: "fa-solid fa-person-walking-arrow-right" },
  { path: "/settings/biling", label: "Biling", icon: "fa-solid fa-credit-card" },
  { label: "Akademik sozlamalar", type: "header" },
  { path: "/settings/exams", label: "Imtihon", icon: "fa-solid fa-file-pen" },
  { path: "/settings/imtihonlar", label: "Imtihon sozlamalari", icon: "fa-solid fa-gear" },
  { path: "/settings/check", label: "Check", icon: "fa-solid fa-check-circle" },
  { path: "/settings/hisoblar-tolovlar", label: "Hisoblar va To'lovlar", icon: "fa-solid fa-money-bill" },
];

function Settings() {
  return (
    <div className="d-flex" style={{ minHeight: 'calc(100vh - 60px)', background: '#f8fafc' }}>
      {/* Left Sidebar */}
      <div className="bg-white border-end" style={{ width: '240px', flexShrink: 0, padding: '16px 0', overflowY: 'auto' }}>
        {settingsMenu.map((item, i) => item.type === 'header' ? (
          <div key={i} className="px-3 pt-3 pb-1">
            <span className="text-muted fw-semibold" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{item.label}</span>
          </div>
        ) : (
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
          <Route index element={<Navigate to="umumiysozlamalar" replace />} />
          <Route path="umumiysozlamalar" element={<UmumiySozlamalar />} />
          <Route path="arxiv" element={<Arxiv />} />
          <Route path="bayram-kunlari" element={<Holidays />} />
          <Route path="ketgan-oquvchilar" element={<Leftgroup />} />
          <Route path="xonalar" element={<Rooms />} />
          <Route path="imtihonlar" element={<Imtihonlid />} />
          <Route path="check" element={<Check />} />
          <Route path="hisoblar-tolovlar" element={<STolovlar />} />
          <Route path="tarketganlar" element={<Leftgroup />} />
          <Route path="kurslar" element={<CenterAutomation />} />
          <Route path="biling" element={<Billing />} />
          <Route path="exams" element={<Exams />} />
        </Routes>
        <Outlet />
      </div>
    </div>
  );
}

export default Settings;
