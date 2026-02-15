import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./routes/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import RegisterWorker from "./pages/auth/RegisterWorker";
import RegisterEstablishment from "./pages/auth/RegisterEstablishment";
import RegisterChoice from "./pages/auth/RegisterChoice";

import WorkerDashboard from "./pages/dashboard/worker/WorkerDashboard";
import EstablishmentDashboard from "./pages/dashboard/EstablishmentDashboard";

import VerifyEmail from "./pages/auth/VerifyEmail";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import WorkerProfile from "./pages/dashboard/WorkerProfile";
import Missions from "./pages/dashboard/worker/Missions";
import MyApplications from "./pages/dashboard/worker/MyApplications";
import AvailabilityCalendar from "./pages/dashboard/worker/AvailabilityCalendar";
import CreateMission from "./pages/dashboard/CreateMission";
import EstablishmentMissions from "./pages/dashboard/EstablishmentMissions";
import MissionApplications from "./pages/dashboard/establishment/MissionApplications";
import EstablishmentProfile from "./pages/dashboard/establishment/EstablishmentProfile";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import AdminWorkers from "./pages/dashboard/admin/AdminWorkers";
import AdminDashboard from "./pages/dashboard/admin/AdminDashboard";
import AdminProfile from "./pages/dashboard/admin/AdminProfile";
import SearchWorkers from "./pages/dashboard/establishment/SearchWorkers";
import Chat from "./pages/dashboard/Chat";





import { Toaster } from "react-hot-toast";

function App() {

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            borderRadius: '1rem',
            background: '#fff',
            color: '#334155',
            fontWeight: '600',
            fontFamily: 'Inter, system-ui, sans-serif'
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register/worker" element={<RegisterWorker />} />
          <Route path="/register/establishment" element={<RegisterEstablishment />} />
          <Route path="/register" element={<RegisterChoice />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/dashboard/worker"
            element={
              <ProtectedRoute>
                <WorkerDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/establishment"
            element={
              <ProtectedRoute>
                <EstablishmentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/establishment/search-workers"
            element={
              <ProtectedRoute>
                <SearchWorkers />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/verify-email" element={<VerifyEmail />} />

          <Route path="/dashboard/profile" element={
            <ProtectedRoute allowedRoles={["WORKER"]}>
              <WorkerProfile />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/missions" element={
            <ProtectedRoute>
              <Missions />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/applications" element={
            <ProtectedRoute>
              <MyApplications />
            </ProtectedRoute>
          } />

          <Route path="/dashboard/worker/calendar" element={
            <ProtectedRoute>
              <AvailabilityCalendar />
            </ProtectedRoute>
          } />

          <Route
            path="/dashboard/establishment/create-mission"
            element={
              <ProtectedRoute>
                <CreateMission />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/establishment/missions"
            element={
              <ProtectedRoute>
                <EstablishmentMissions />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/establishment/missions/:id"
            element={
              <ProtectedRoute>
                <MissionApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/establishment/profile"
            element={
              <ProtectedRoute allowedRoles={["ESTABLISHMENT"]}>
                <EstablishmentProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/admin"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <DashboardLayout>
                  <AdminDashboard />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/admin/workers"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <DashboardLayout>
                  <AdminWorkers />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/admin/profile"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
