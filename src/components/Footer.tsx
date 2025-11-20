import { Mail, Phone, MapPin } from 'lucide-react';

type FooterProps = {
  onNavigate: (page: string) => void;
};

function ModernLogoWhite() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <defs>
        <linearGradient id="logoGradWhite" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#60a5fa', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
        </linearGradient>
      </defs>

      <path
        d="M20 8L28 16L24 20L32 28L20 20L16 28L8 20L12 16L20 8Z"
        fill="url(#logoGradWhite)"
      />

      <path
        d="M20 14L24 18L20 20L24 24L20 20L16 24L20 20L16 18L20 14Z"
        fill="white"
        opacity="0.3"
      />
    </svg>
  );
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <ModernLogoWhite />
              <span className="text-2xl font-black">TUTORA24</span>
            </div>
            <p className="text-gray-400 mb-4">
              Connecting university students with expert tutors in key academic subjects.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contact@tutora24.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+44 20 1234 5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>London, United Kingdom</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">FOR STUDENTS</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => onNavigate('tutors')} className="hover:text-white transition">
                  Find Tutors
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pricing')} className="hover:text-white transition">
                  Free Trial
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition">
                  How It Works
                </button>
              </li>
              <li>
                <button className="hover:text-white transition">Success Stories</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">FOR TUTORS</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => onNavigate('register')} className="hover:text-white transition">
                  Become a Tutor
                </button>
              </li>
              <li>
                <button className="hover:text-white transition">Tutor Resources</button>
              </li>
              <li>
                <button className="hover:text-white transition">Payment Info</button>
              </li>
              <li>
                <button className="hover:text-white transition">Guidelines</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">COMPANY</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition">
                  Contact
                </button>
              </li>
              <li>
                <button className="hover:text-white transition">Privacy Policy</button>
              </li>
              <li>
                <button className="hover:text-white transition">Terms of Service</button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Tutora24. All rights reserved. Empowering students to excel academically.</p>
        </div>
      </div>
    </footer>
  );
}
