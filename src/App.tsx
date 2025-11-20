import { useState } from 'react';
import { AuthProvider } from './lib/auth-context';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { FindTutors } from './pages/FindTutors';
import { Register } from './pages/Register';
import { About } from './pages/About';
import { Pricing } from './pages/Pricing';
import { Contact } from './pages/Contact';
import { StudentLogin } from './pages/StudentLogin';
import { TutorLogin } from './pages/TutorLogin';
import { TutorDashboard } from './pages/TutorDashboard';

type Page =
  | 'home'
  | 'tutors'
  | 'register'
  | 'about'
  | 'pricing'
  | 'contact'
  | 'student-login'
  | 'tutor-login'
  | 'tutor-dashboard';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const authPages = ['student-login', 'tutor-login', 'tutor-dashboard'];
  const showHeader = !authPages.includes(currentPage);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'tutors':
        return <FindTutors />;
      case 'register':
        return <Register onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'pricing':
        return <Pricing onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      case 'student-login':
        return <StudentLogin onNavigate={handleNavigate} />;
      case 'tutor-login':
        return <TutorLogin onNavigate={handleNavigate} />;
      case 'tutor-dashboard':
        return <TutorDashboard onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {showHeader && <Header currentPage={currentPage} onNavigate={handleNavigate} />}
      <main className="flex-1">{renderPage()}</main>
      {showHeader && <Footer onNavigate={handleNavigate} />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
