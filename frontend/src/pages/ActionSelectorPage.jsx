import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, UserCheck, Users } from 'lucide-react';
import Button from '../components/common/Button';

const ActionSelectorPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get('role') || 'student';

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white">
        <div className="iiit-container max-w-5xl">
          <p className="iiit-subtitle mb-2">IIIT Una Portal</p>
          <h1 className="iiit-heading mb-2">IIITU Classroom Access</h1>
          <p className="text-slate-600 mb-8">Select how you want to continue in the IIITU Dashboard.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="iiit-card p-8">
              <Users className="text-secondary mb-4" size={32} />
              <h2 className="text-2xl font-semibold text-primary mb-2">New Student Registration</h2>
              <p className="text-slate-600 mb-6">Create a student account and start using the IIIT Una Portal.</p>
              <Button variant="outline" className="w-full" onClick={() => navigate(`/signup?role=${role}`)}>
                Create Account <ArrowRight size={16} />
              </Button>
            </div>

            <div className="iiit-card p-8">
              <UserCheck className="text-secondary mb-4" size={32} />
              <h2 className="text-2xl font-semibold text-primary mb-2">Existing User Login</h2>
              <p className="text-slate-600 mb-6">Sign in with your credentials to access classes and submissions.</p>
              <Button variant="primary" className="w-full" onClick={() => navigate(`/login?role=${role}`)}>
                Continue to Login <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ActionSelectorPage;
