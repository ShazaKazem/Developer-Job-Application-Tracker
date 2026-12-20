import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Public Pages
const Home = lazy(() => import("../pages/public/Home"));
const NotFound = lazy(() => import("../pages/public/NotFound"));

// Auth Pages
const Login = lazy(() => import("../pages/auth/Login"));
const Register = lazy(() => import("../pages/auth/Register"));

// User Pages
const Dashboard = lazy(() => import("../pages/user/Dashboard"));
const JobBoard = lazy(() => import("../pages/user/JobBoard"));
const JobDetails = lazy(() => import("../pages/user/JobDetails"));
const Settings = lazy(() => import("../pages/user/Settings"));
const Profile = lazy(() => import("../pages/user/Profile"));
const AddApplication = lazy(() => import("../pages/user/AddApplication"));
const MyApplications = lazy(() => import("../pages/user/MyApplications"));
const EditApplication = lazy(() => import("../pages/user/EditApplication"));
const SavedJobs = lazy(() => import("../pages/user/SavedJobs"));

// Layout & Protection
import UserLayout from "../components/layout/UserLayout";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-light-bg text-light-text dark:bg-dark-bg dark:text-dark-text">
          <div className="text-center">
            <div className="mx-auto size-10 animate-spin rounded-full border-4 border-light-border border-t-blue-700 dark:border-dark-border dark:border-t-blue-400" />
            <p className="mt-4 text-sm font-medium">Loading page...</p>
          </div>
        </div>
      }
    >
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
            <Route
              path="/applications/edit/:id"
              element={<EditApplication />}
            />

            <Route path="/addapplication" element={<AddApplication />} />

            <Route path="/saved-jobs" element={<SavedJobs />} />
          </Route>

          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
