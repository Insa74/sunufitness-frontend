import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import page components
import HomePage from './pages/Home';
import ServicesPage from './pages/Services';
import PaymentPage from './pages/Payment';
import ReservationPage from './pages/Reservation';
import MemberPage from './pages/Member';
import LoginPage from './pages/Auth/Login';
import RegisterPage from './pages/Auth/Register';
import ForgotPasswordPage from './pages/Auth/ForgotPassword';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import About from './pages/About';
import HubPage from './pages/Hub';
import AdminDashboard from './pages/Admin';
import AdminSubscriptions from './pages/Admin/Subscriptions';
import AdminCoaches from './pages/Admin/Coaches';
import AdminSchedule from './pages/Admin/Schedule';
import AdminCours from './pages/Admin/Cours';
import AdminMembres from './pages/Admin/Membres';
import AdminAccueil from './pages/Admin/Accueil';
import CaissePage from './pages/Caisse';
import ScanPage from './pages/Scan';
import TablettePage from './pages/Tablette';
import MyQrPage from './pages/MyQr';
import MemberWorkspace from './pages/Coach/MemberWorkspace';
import CoachsExternesPage from './pages/CoachsExternes';
import CoachProtectedRoute from './components/CoachProtectedRoute';
import AgendaPage from './pages/Agenda';
import PreferencesPage from './pages/Preferences';
import MenuBoissonsPage from './pages/MenuBoissons';
import AdminMenuBoissons from './pages/Admin/MenuBoissons';
import AdminMarathon from './pages/Admin/Marathon';
import NosCoachesPage from './pages/NosCoaches';
import AdminCoachesSite from './pages/Admin/CoachesSite';
import AdminFondateur from './pages/Admin/Fondateur';


const AppRoutes = () => {
  return (
    <Router>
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
        {/* Campagne retirée du site : les anciens liens partagés mènent à l'accueil */}
        <Route path="/prepa-marathon" element={<Navigate to="/" replace />} />
        <Route path="/nos-coaches" element={<NosCoachesPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
