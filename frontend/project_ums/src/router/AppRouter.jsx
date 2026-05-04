import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/common/Login";
import AdminLayout from "../layouts/AdminLayout";
import AdminDash from "../pages/admin/AdminDash";
import Scheduler from "../pages/admin/Scheduler";

import ProtectedRoute from "../components/ProtectedRoute";

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDash />} />
          <Route path="scheduler" element={<Scheduler />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;