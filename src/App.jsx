import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import Reports from "./pages/Reports";
import Staff from "./pages/Staff";
import Settings from "./pages/Settings";
import Students from "./pages/Students";
import Groups from "./pages/Groups";
import Finance from "./pages/Finance";
import Teachers from "./pages/Teachers";
import ImportExcel from "./pages/ImportExcel";


function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/students" element={<Students />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/reports/*" element={<Reports />} />
          <Route path="/settings/*" element={<Settings />} />
          <Route path="/import-excel" element={<ImportExcel />} />

        </Route>
      </Routes>
     
    </>
  );
}

export default App;
