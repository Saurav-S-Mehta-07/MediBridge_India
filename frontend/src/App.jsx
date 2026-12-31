import "./styles/globals.css";
import "./styles/shared.css";
import "./styles/dashboard.css";
import { Navigate, Route, Routes } from "react-router-dom";
import { PublicLayout, HomePage } from "./pages/PublicPages.jsx";
import { AboutPage, AiAssistantPage, ContactPage, HowItWorksPage, NotFoundPage, PrivacyPage, TermsPage, TravelPage } from "./pages/PublicInfoPages.jsx";
import { HospitalsPage, HospitalDetailPage } from "./pages/HospitalPages.jsx";
import { TreatmentsPage, TreatmentDetailPage } from "./pages/TreatmentPages.jsx";
import { LoginPage, RegisterPage, ForgotPasswordPage } from "./pages/AuthPages.jsx";
import { PatientLayout, PatientDashboard, PatientProfile, PatientEnquiries, PatientAppointments, PatientDocuments, PatientQuotes, PatientTravel, PatientAssistant, HospitalLayout, HospitalDashboard, HospitalEnquiries, HospitalQuotations, HospitalAppointments, HospitalProfile, AdminLayout, AdminDashboard, AdminPatients, AdminHospitals, AdminEnquiries, AdminAnalytics } from "./pages/DashboardPages.jsx";

export default function App(){
 return <Routes>
  <Route element={<PublicLayout/>}>
   <Route index element={<HomePage/>}/>
   <Route path="hospitals" element={<HospitalsPage/>}/>
   <Route path="hospitals/:id" element={<HospitalDetailPage/>}/>
   <Route path="treatments" element={<TreatmentsPage/>}/>
   <Route path="treatments/:id" element={<TreatmentDetailPage/>}/>
   <Route path="how-it-works" element={<HowItWorksPage/>}/>
   <Route path="travel" element={<TravelPage/>}/>
   <Route path="ai-assistant" element={<AiAssistantPage/>}/>
   <Route path="about" element={<AboutPage/>}/>
   <Route path="contact" element={<ContactPage/>}/>
   <Route path="login" element={<LoginPage/>}/>
   <Route path="register" element={<RegisterPage/>}/>
   <Route path="forgot-password" element={<ForgotPasswordPage/>}/>
   <Route path="privacy" element={<PrivacyPage/>}/>
   <Route path="terms" element={<TermsPage/>}/>
  </Route>
  <Route path="patient" element={<PatientLayout/>}>
   <Route index element={<Navigate to="dashboard" replace/>}/>
   <Route path="dashboard" element={<PatientDashboard/>}/>
   <Route path="profile" element={<PatientProfile/>}/>
   <Route path="enquiries" element={<PatientEnquiries/>}/>
   <Route path="appointments" element={<PatientAppointments/>}/>
   <Route path="documents" element={<PatientDocuments/>}/>
   <Route path="quotes" element={<PatientQuotes/>}/>
   <Route path="travel" element={<PatientTravel/>}/>
   <Route path="assistant" element={<PatientAssistant/>}/>
  </Route>
  <Route path="hospital" element={<HospitalLayout/>}>
   <Route index element={<Navigate to="dashboard" replace/>}/>
   <Route path="dashboard" element={<HospitalDashboard/>}/>
   <Route path="enquiries" element={<HospitalEnquiries/>}/>
   <Route path="quotations" element={<HospitalQuotations/>}/>
   <Route path="appointments" element={<HospitalAppointments/>}/>
   <Route path="profile" element={<HospitalProfile/>}/>
  </Route>
  <Route path="admin" element={<AdminLayout/>}>
   <Route index element={<Navigate to="dashboard" replace/>}/>
   <Route path="dashboard" element={<AdminDashboard/>}/>
   <Route path="patients" element={<AdminPatients/>}/>
   <Route path="hospitals" element={<AdminHospitals/>}/>
   <Route path="enquiries" element={<AdminEnquiries/>}/>
   <Route path="analytics" element={<AdminAnalytics/>}/>
  </Route>
  <Route path="*" element={<NotFoundPage/>}/>
 </Routes>
}
