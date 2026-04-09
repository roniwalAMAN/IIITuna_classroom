import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const StudentLoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('user_role', 'student');
    navigate('/student/home');
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section">
        <div className="iiit-container max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="iiit-card p-8 bg-white">
            <p className="iiit-subtitle mb-3">Student Access</p>
            <h1 className="iiit-heading mb-3">IIITU Dashboard Login</h1>
            <p className="text-slate-600">Use institutional credentials to access assignments, quizzes, and profile data.</p>
          </div>

          <form onSubmit={handleLogin} className="iiit-card p-8 space-y-5">
            <Input label="Enrollment Number" icon={User} placeholder="Enter enrollment" />
            <Input label="Password" icon={Lock} type="password" placeholder="Enter password" />
            <Button type="submit" className="w-full" variant="primary">
              Login to IIIT Una Portal
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default StudentLoginPage;
