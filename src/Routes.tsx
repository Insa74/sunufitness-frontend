import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages chargées à la demande (code-splitting) : la page d'accueil reste dans le bundle principal
import HomePage from './pages/Home';
const ServicesPage = lazy(() => import('./pages/Services'));
const PaymentPage = lazy(() => import('./pages/Payment'));
const ReservationPage = lazy(() => import('./pages/Reservation'));
const MemberPage = lazy(() => import('./pages/Member'));
const LoginPage = lazy(() => import('./pages/Auth/Login'));
const RegisterPage = lazy(() => import('./pages/Auth/Register'));
const ForgotPasswordPage = lazy(() => import('./pages/Auth/ForgotPassword'));
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
const About = lazy(() => import('./pages/About'));
const HubPage = lazy(() => import('./pages/Hub'));
const AdminDashboard = lazy(() => import('./pages/Admin'));
const AdminSubscriptions = lazy(() => import('./pages/Admin/Subscriptions'));
const AdminCoaches = lazy(() => import('./pages/Admin/Coaches'));
const AdminSchedule = lazy(() => import('./pages/Admin/Schedule'));
const AdminCours = lazy(() => import('./pages/Admin/Cours'));
const AdminMembres = lazy(() => import('./pages/Admin/Membres'));
const AdminAccueil = lazy(() => import('./pages/Admin/Accueil'));
const CaissePage = lazy(() => import('./pages/Caisse'));
const ScanPage = lazy(() => import('./pages/Scan'));
const TablettePage = lazy(() => import('./pages/Tablette'));
const MyQrPage = lazy(() => import('./pages/MyQr'));
const MemberWorkspace = lazy(() => import('./pages/Coach/MemberWorkspace'));
const CoachsExternesPage = lazy(() => import('./pages/CoachsExternes'));
import CoachProtectedRoute from './components/CoachProtectedRoute';
const AgendaPage = lazy(() => import('./pages/Agenda'));
const PreferencesPage = lazy(() => import('./pages/Preferences'));
const MenuBoissonsPage = lazy(() => import('./pages/MenuBoissons'));
const AdminMenuBoissons = lazy(() => import('./pages/Admin/MenuBoissons'));
const PrepaMarathonPage = lazy(() => import('./pages/PrepaMarathon'));
const AdminMarathon = lazy(() => import('./pages/Admin/Marathon'));
const NosCoachesPage = lazy(() => import('./pages/NosCoaches'));
const AdminCoachesSite = lazy(() => import('./pages/Admin/CoachesSite'));
const AdminFondateur = lazy(() => import('./pages/Admin/Fondateur'));


const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
  </div>
);

const AppRoutes = () => {
  return (
    <Router>
      <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<HomePage />} />
        {/* Hub central — point d'entrée admin */}
        <Route path="/admin" element={<HubPage />} />
        {/* Modules admin */}
        <Route path="/admin/dashboard" element={<AdminProtectedRoute><AdminAccueil /></AdminProtectedRoute>} />
        <Route path="/admin/statistiques" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>} />
        <Route path="/admin/subscriptions" element={<AdminProtectedRoute><AdminSubscriptions /></AdminProtectedRoute>} />
        <Route path="/admin/coaches" element={<AdminProtectedRoute><AdminCoaches /></AdminProtectedRoute>} />
        <Route path="/admin/schedule" element={<AdminProtectedRoute><AdminSchedule /></AdminProtectedRoute>} />
        <Route path="/admin/cours" element={<AdminProtectedRoute><AdminCours /></AdminProtectedRoute>} />
        <Route path="/admin/membres" element={<AdminProtectedRoute><AdminMembres /></AdminProtectedRoute>} />
        <Route path="/admin/menu-boissons" element={<AdminProtectedRoute><AdminMenuBoissons /></AdminProtectedRoute>} />
        <Route path="/admin/marathon" element={<AdminProtectedRoute><AdminMarathon /></AdminProtectedRoute>} />
        <Route path="/admin/coaches-site" element={<AdminProtectedRoute><AdminCoachesSite /></AdminProtectedRoute>} />
        <Route path="/admin/fondateur" element={<AdminProtectedRoute><AdminFondateur /></AdminProtectedRoute>} />
        <Route path="/caisse" element={<CaissePage />} />
        <Route path="/agenda" element={<CoachProtectedRoute><AgendaPage /></CoachProtectedRoute>} />
        <Route path="/coach/membres" element={<CoachProtectedRoute><MemberWorkspace /></CoachProtectedRoute>} />
        <Route path="/coachs-externes" element={<CoachProtectedRoute><CoachsExternesPage /></CoachProtectedRoute>} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/reservation" element={<ProtectedRoute><ReservationPage /></ProtectedRoute>} />
        <Route path="/member" element={<ProtectedRoute><MemberPage /></ProtectedRoute>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path='/about' element={<About />} />
        <Route path="/menu-boissons" element={<MenuBoissonsPage />} />
        <Route path="/scan" element={<ScanPage />} />
        <Route path="/tablette" element={<TablettePage />} />
        <Route path="/mon-qr/:token" element={<MyQrPage />} />
        <Route path="/preferences" element={<PreferencesPage />} />
        <Route path="/prepa-marathon" element={<PrepaMarathonPage />} />
        <Route path="/nos-coaches" element={<NosCoachesPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      </Suspense>
    </Router>
  );
};

export default AppRoutes;
