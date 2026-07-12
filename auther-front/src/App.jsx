import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import AdminDashboard from './pages/admin/AdminDashboard'
import UserDashboard from './pages/user/UserDashboard'
import AboutAthar from './components/AboutAthar'
import AboutManbar from './components/AboutManbar'
import Agenda from './components/Agenda'
import Footer from './components/Footer'
import Countdown from './components/Countdown'
import FAQ from './components/FAQ'
import useReveal from './hooks/useReveal'
import useActiveSection from "./hooks/useActiveSection"
import { getUser, logout as authLogout } from './services/authService'
import apiClient from './services/apiClient'

function computeRegStatus(settings) {
  if (!settings) return 'open';
  const now   = new Date();
  const start = settings.startDate ? new Date(settings.startDate) : null;
  const end   = settings.endDate   ? new Date(settings.endDate)   : null;
  if (start && now < start) return 'before';
  if (end   && now > end)   return 'closed';
  return 'open';
}

function getInitialView() {
  const u = getUser();
  if (!u) return 'home';
  if (u.role === 'ADMIN') return 'admin';
  return 'dashboard';
}

function App() {
  const [view, setView] = useState(getInitialView);
  const [pendingSection, setPendingSection] = useState(null);
  const [user, setUser] = useState(getUser());
  const [regSettings, setRegSettings] = useState(null);

  useEffect(() => {
    apiClient.get('/api/registration-settings')
      .then(r => setRegSettings(r.data))
      .catch(() => {});
  }, []);

  const regStatus = computeRegStatus(regSettings);

  const isHome = view === 'home';
  useActiveSection(isHome);
  useReveal(isHome);

  useEffect(() => {
    if (!isHome || !pendingSection) return;
    const el = document.getElementById(pendingSection);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setPendingSection(null);
  }, [isHome, pendingSection]);

  const showHome = () => {
    setPendingSection(null);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showRegister = () => {
    if (regStatus === 'before' || regStatus === 'closed') return;
    setView('register');
  };
  const showLogin    = () => setView('login');

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    if (loggedInUser?.role === 'ADMIN') {
      setView('admin');
    } else {
      setView('dashboard');
    }
  };

  const handleLogout = () => {
    authLogout();
    setUser(null);
    setView('home');
  };

  const navigateToSection = (sectionId) => {
    if (isHome) {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setPendingSection(sectionId);
    setView('home');
  };

  const handleAboutAthar   = () => navigateToSection('about-athar');
  const handleAboutManbar  = () => navigateToSection('about-manbar');
  const handleAgenda       = () => navigateToSection('agenda');
  const handleFaq          = () => navigateToSection('faq');

  const navbarProps = {
    onHomeClick:        showHome,
    onLoginClick:       showLogin,
    onRegisterClick:    showRegister,
    onAboutAtharClick:  handleAboutAthar,
    onAboutManbarClick: handleAboutManbar,
    onAgendaClick:      handleAgenda,
    onFaqClick:         handleFaq,
    user,
    onLogout:           handleLogout,
    regStatus,
  };

  if (view === 'admin') {
    return <AdminDashboard user={user} onLogout={handleLogout} />;
  }

  if (view === 'dashboard') {
    return <UserDashboard user={user} onLogout={handleLogout} onHome={showHome} />;
  }

  if (view === 'login') {
    return <Login onBack={showHome} onLoginSuccess={handleLoginSuccess} />;
  }

  if (view === 'register') {
    return (
      <>
        <Navbar {...navbarProps} />
        <Register onBack={showHome} />
      </>
    );
  }

  return (
    <>
      <Navbar {...navbarProps} />
      <Hero onRegisterClick={showRegister} regStatus={regStatus} />
      <AboutAthar />
      <AboutManbar />
      <Agenda />
      <FAQ />
      <Footer />
      <Countdown />
    </>
  );
}

export default App;
