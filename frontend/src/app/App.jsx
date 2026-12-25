import { Navigate, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { SiteLayout } from "../components/layout/SiteLayout.jsx";
import AuthPage from "../features/auth/AuthPage.jsx";
import {
  HospitalsPage,
  HospitalDetailPage,
} from "../features/hospitals/HospitalPages.jsx";
import {
  DoctorsPage,
  DoctorDetailPage,
} from "../features/doctors/DoctorPages.jsx";
import HomePage from "../features/home/HomePage.jsx";
import { NotFoundPage, PublicPage } from "../features/pages/PublicPages.jsx";
import { useAuth } from "../context/AuthContext.jsx";
const PortalGate = lazy(() =>
  import("../features/portal/PortalShell.jsx").then((module) => ({
    default: module.PortalGate,
  })),
);
const RouteLoading = () => (
  <div className="portal-gate">
    <p>Loading workspace...</p>
  </div>
);

function ProtectedPortal({ role }) {
  const { user, loading } = useAuth();
  if (loading)
    return (
      <div className="portal-gate">
        <p>Loading account...</p>
      </div>
    );
  if (!user) return <Navigate to="/login" replace />;
  const expected =
    role === "patient" ? "PATIENT" : role === "hospital" ? "HOSPITAL" : "ADMIN";
  if (user.role !== expected) return <Navigate to="/" replace />;
  return <PortalGate role={role} />;
}

export default function App() {
  return (
    <Suspense fallback={<RouteLoading />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<PublicPage />} />
          <Route path="hospitals" element={<HospitalsPage />} />
          <Route
            path="hospitals/:hospitalId"
            element={<HospitalDetailPage />}
          />
          <Route path="doctors" element={<DoctorsPage />} />
          <Route path="doctors/:doctorId" element={<DoctorDetailPage />} />
          <Route path="treatments" element={<PublicPage />} />
          <Route path="how-it-works" element={<PublicPage />} />
          <Route path="travel" element={<PublicPage />} />
          <Route path="ai-assistance" element={<PublicPage />} />
          <Route path="contact" element={<PublicPage />} />
          <Route path="faq" element={<PublicPage />} />
          <Route path="privacy" element={<PublicPage />} />
          <Route path="terms" element={<PublicPage />} />
          <Route path="login" element={<AuthPage mode="login" />} />
          <Route path="register" element={<AuthPage mode="register" />} />
          <Route
            path="portal/patient"
            element={<ProtectedPortal role="patient" />}
          />
          <Route
            path="portal/hospital"
            element={<ProtectedPortal role="hospital" />}
          />
          <Route
            path="portal/admin"
            element={<ProtectedPortal role="admin" />}
          />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
