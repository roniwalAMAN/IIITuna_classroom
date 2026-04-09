import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Lock } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const TeacherLoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('user_role', 'teacher');
    navigate('/teacher/home');
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section">
        <div className="iiit-container max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="iiit-card p-8 bg-white">
            <p className="iiit-subtitle mb-3">Faculty Access</p>
            <h1 className="iiit-heading mb-3">IIIT Una Portal Login</h1>
            <p className="text-slate-600">Manage courses, class announcements, and assignment workflows from one dashboard.</p>
          </div>

          <form onSubmit={handleLogin} className="iiit-card p-8 space-y-5">
            <Input label="Faculty ID" icon={GraduationCap} placeholder="Enter faculty ID" />
            <Input label="Password" icon={Lock} type="password" placeholder="Enter password" />
            <Button type="submit" className="w-full" variant="primary">
              Login to IIITU Dashboard
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default TeacherLoginPage;
