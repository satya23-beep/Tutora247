import { useState } from 'react';
import { Menu, X } from 'lucide-react';

type HeaderProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
};

function ModernLogo() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-10 h-10"
    >
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#0066ff', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#0052cc', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      <path
        d="M20 8L28 16L24 20L32 28L20 20L16 28L8 20L12 16L20 8Z"
        fill="url(#logoGrad)"
      />

      <path
        d="M20 14L24 18L20 20L24 24L20 20L16 24L20 20L16 18L20 14Z"
        fill="white"
        opacity="0.3"
      />
    </svg>
  );
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'HOME', page: 'home' },
    { label: 'FIND TUTORS', page: 'tutors' },
    { label: 'PRICING', page: 'pricing' },
    { label: 'ABOUT', page: 'about' },
    { label: 'CONTACT', page: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center space-x-3 hover:opacity-80 transition"
        >
          <div className="relative">
            <ModernLogo />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-gray-900">TUTORA24</span>
            <span className="text-xs font-semibold text-blue-600">Learning Hub</span>
          </div>
        </button>

        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                currentPage === item.page
                  ? 'bg-blue-100 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center space-x-3">
          <button
            onClick={() => onNavigate('student-login')}
            className="text-gray-700 font-bold hover:text-blue-600 transition px-4 py-2"
          >
            Student Login
          </button>
          <button
            onClick={() => onNavigate('tutor-login')}
            className="text-gray-700 font-bold hover:text-blue-600 transition px-4 py-2"
          >
            Tutor Login
          </button>
          <div className="w-px h-6 bg-gray-300"></div>
          <button
            onClick={() => onNavigate('register')}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-bold hover:shadow-lg transition-all transform hover:scale-105"
          >
            Become a Tutor
          </button>
          <button
            onClick={() => onNavigate('tutors')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all"
          >
            Start Free Trial
          </button>
        </div>

        <button
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-in fade-in">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2 rounded-lg font-semibold transition-all ${
                  currentPage === item.page
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-gray-100 pt-3 space-y-2">
              <button
                onClick={() => {
                  onNavigate('student-login');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-semibold"
              >
                Student Login
              </button>
              <button
                onClick={() => {
                  onNavigate('tutor-login');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg font-semibold"
              >
                Tutor Login
              </button>
            </div>

            <div className="border-t border-gray-100 pt-3 space-y-3">
              <button
                onClick={() => {
                  onNavigate('register');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-bold"
              >
                Become a Tutor
              </button>
              <button
                onClick={() => {
                  onNavigate('tutors');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-bold"
              >
                Start Free Trial
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
