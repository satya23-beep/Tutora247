import { useState, useEffect } from 'react';
import { AlertCircle, LogOut, Mail, Phone, MapPin, BookOpen, Clock, DollarSign } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth-context';

type TutorDashboardProps = {
  onNavigate: (page: string) => void;
};

interface TutorApplication {
  id: string;
  full_name: string;
  email: string;
  university: string;
  degree: string;
  years_experience: number;
  hourly_rate: number;
  bio: string;
  selected_subjects: string[];
  status: string;
  created_at: string;
}

export function TutorDashboard({ onNavigate }: TutorDashboardProps) {
  const { user, signOut } = useAuth();
  const [application, setApplication] = useState<TutorApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTutorApplication();
  }, [user]);

  async function loadTutorApplication() {
    if (!user) {
      setError('You must be logged in');
      setLoading(false);
      return;
    }

    try {
      const { data, error: err } = await supabase
        .from('tutor_applications')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (err) throw err;

      if (data) {
        setApplication(data);
      } else {
        setError('Tutor application not found');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load application');
    } finally {
      setLoading(false);
    }
  }

  const handleSignOut = async () => {
    await signOut();
    onNavigate('home');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please log in to access the tutor dashboard</p>
          <button
            onClick={() => onNavigate('tutor-login')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
        <div className="container mx-auto px-4 max-w-md">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Error</h2>
            <p className="text-gray-600 mb-6">{error || 'Failed to load dashboard'}</p>
            <button
              onClick={() => onNavigate('register')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700"
            >
              Complete Registration
            </button>
          </div>
        </div>
      </div>
    );
  }

  const statusConfig = {
    pending: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      badge: 'bg-yellow-100 text-yellow-800',
      icon: 'text-yellow-600',
    },
    approved: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      badge: 'bg-green-100 text-green-800',
      icon: 'text-green-600',
    },
    rejected: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      badge: 'bg-red-100 text-red-800',
      icon: 'text-red-600',
    },
  };

  const status = application.status as keyof typeof statusConfig;
  const config = statusConfig[status] || statusConfig.pending;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-black text-gray-900">Tutor Dashboard</h1>
          <button
            onClick={handleSignOut}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-bold">Sign Out</span>
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className={`border-2 ${config.border} rounded-2xl ${config.bg} p-8 mb-8`}>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h2 className="text-3xl font-black text-gray-900">Application Status</h2>
                <span
                  className={`px-4 py-2 rounded-full font-bold text-sm ${config.badge}`}
                >
                  {status === 'pending' && 'Verification Pending'}
                  {status === 'approved' && 'Approved & Active'}
                  {status === 'rejected' && 'Not Approved'}
                </span>
              </div>
              <p className="text-gray-600">
                {status === 'pending' &&
                  'Your application is under review. We will verify your qualifications and contact you within 2-3 business days.'}
                {status === 'approved' &&
                  'Your profile is approved! You can now accept student sessions and manage your bookings.'}
                {status === 'rejected' &&
                  'Unfortunately, your application was not approved at this time. Please contact support for details.'}
              </p>
            </div>
            <AlertCircle className={`w-12 h-12 ${config.icon} flex-shrink-0`} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 font-semibold">Full Name</p>
                <p className="text-lg text-gray-900">{application.full_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">Email</p>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <p className="text-lg text-gray-900">{application.email}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">University</p>
                <p className="text-lg text-gray-900">{application.university}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 font-semibold">Degree</p>
                <p className="text-lg text-gray-900">{application.degree}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Teaching Details</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <p className="text-sm text-gray-600 font-semibold">Experience</p>
                </div>
                <p className="text-lg text-gray-900">{application.years_experience} years</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <DollarSign className="w-4 h-4 text-green-600" />
                  <p className="text-sm text-gray-600 font-semibold">Hourly Rate</p>
                </div>
                <p className="text-lg text-gray-900">£{application.hourly_rate}/hour</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <BookOpen className="w-4 h-4 text-purple-600" />
                  <p className="text-sm text-gray-600 font-semibold">Subjects</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {application.selected_subjects?.map((subject, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow p-8 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Biography</h3>
          <p className="text-gray-700 leading-relaxed">{application.bio}</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8">
          <h3 className="text-lg font-bold text-blue-900 mb-4">Submitted On</h3>
          <p className="text-blue-800">
            {new Date(application.created_at).toLocaleDateString('en-GB', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
