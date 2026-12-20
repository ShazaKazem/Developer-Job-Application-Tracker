
import { Routes, Route } from "react-router-dom";

import Home from "../pages/public/Home";
import NotFound from "../pages/public/NotFound";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/user/Dashboard";
import JobBoard from "../pages/user/JobBoard";
import JobDetails from "../pages/user/JobDetails";
import Settings from "../pages/user/Settings";
import Profile from "../pages/user/Profile";
import AddApplication from "../pages/user/AddApplication";
import MyApplications from "../pages/user/MyApplications";
import EditApplication from "../pages/user/EditApplication";

import SavedJobs from "../pages/user/SavedJobs";
import UserLayout from "../components/layout/UserLayout";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<UserLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/jobs" element={<JobBoard />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/applications" element={<MyApplications />} />
          <Route path="/applications/add" element={<AddApplication />} />
          <Route path="/applications/edit/:id" element={<EditApplication />} />

          <Route path="/addapplication" element={<AddApplication />} />

          <Route path="/saved-jobs" element={<SavedJobs />} />
        </Route>

        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
