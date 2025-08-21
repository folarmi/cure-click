import { Routes, Route } from "react-router-dom";
import { Register } from "../pages/Register";
import {
  AccountSettings,
  Appointments,
  Dashboard,
  ForgotPassword,
  LandingPage,
  Login,
  ResetPassword,
  SearchResultsDashboard,
  SingleDoctor,
  VerifyEmail,
} from "../pages";
import Schedule from "../pages/Schedule";
import ProtectedRoute from "../context/ProtectedRoute";
import { CalendarWrapper } from "../pages/appointment/CalendarWrapper";
import { VideoPreviewScreen } from "../pages/picture-in-picture/VideoPreviewScreen";
import Transactions from "../pages/Transactions";
import { VerifyDoctor } from "../pages/verifyDoctor/VerifyDoctor";

const RoutePage = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/login" element={<Login />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/verify-doctor" element={<VerifyDoctor />} />
        <Route path="/dashboard/results" element={<SearchResultsDashboard />} />
        <Route path="/dashboard/single-doctor/:id" element={<SingleDoctor />} />
        <Route path="/dashboard/schedule" element={<Schedule />} />
        <Route path="/dashboard/transactions" element={<Transactions />} />
        <Route path="/dashboard/appointments" element={<Appointments />} />
        <Route
          path="/dashboard/appointments/video-ui-preview"
          element={<VideoPreviewScreen />}
        />
        <Route
          path="/dashboard/appointments/calendar"
          element={<CalendarWrapper />}
        />
        <Route
          path="/dashboard/account-settings"
          element={<AccountSettings />}
        />
      </Route>
    </Routes>
  );
};

export { RoutePage };
