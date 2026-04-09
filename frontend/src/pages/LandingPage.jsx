import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, Megaphone, Package, ShieldCheck, Users, FileText } from 'lucide-react';
import Button from '../components/common/Button';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="iiit-subtitle mb-3">IIIT Una Portal</p>
            <h1 className="text-3xl md:text-5xl font-bold text-primary leading-tight mb-4">
              IIITU Classroom
            </h1>
            <p className="text-slate-600 mb-8 max-w-xl">
              A structured digital platform for classes, assignments, quizzes, and official communication at
              Indian Institute of Information Technology, Una.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" onClick={() => navigate('/auth-selector')}>
                Open IIIT Una Portal
              </Button>
              <Button variant="secondary" onClick={() => navigate('/login?role=student')}>
                Student Login
              </Button>
              <Button variant="outline" onClick={() => navigate('/login?role=teacher')}>
                Teacher Login
              </Button>
            </div>
          </div>

          <div className="iiit-card p-6">
            <img
              src="/iiitu-logo.png"
              alt="IIIT Una logo"
              className="w-64 h-64 object-contain mx-auto"
            />
            <p className="text-center text-slate-600 text-sm mt-4">
              IIITU Dashboard for students and faculty.
            </p>
          </div>
        </div>
      </section>

      <section className="iiit-section bg-background">
        <div className="iiit-container">
          <h2 className="iiit-heading mb-8">Portal Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: GraduationCap,
                title: 'Academic Tracking',
                desc: 'Keep course progress, attendance context, and class updates in one place.',
              },
              {
                icon: Users,
                title: 'Student and Faculty Access',
                desc: 'Role-specific interface for streamlined academic operations.',
              },
              {
                icon: BookOpen,
                title: 'Assignments and Quizzes',
                desc: 'Manage submissions, deadlines, assessments, and feedback efficiently.',
              },
            ].map((item) => (
              <div key={item.title} className="iiit-card p-6">
                <item.icon className="text-secondary mb-3" size={28} />
                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="iiit-card mt-8 p-5 flex items-center gap-3">
            <ShieldCheck className="text-secondary" size={20} />
            <p className="text-slate-700 text-sm">
              The platform follows a clean institute-grade interface with responsive layout for desktop and mobile.
            </p>
          </div>
        </div>
      </section>

      <section className="iiit-section bg-white border-t border-slate-200">
        <div className="iiit-container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h2 className="iiit-heading mb-2">Teacher Features</h2>
              <p className="text-slate-600">Home page se hi teacher portal ke saare major sections access kar sakte ho.</p>
            </div>
            <Button variant="primary" onClick={() => navigate('/login?role=teacher')}>
              Open Teacher Login
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Teacher Dashboard', icon: Users, path: '/teacher/home' },
              { title: 'Teacher Courses', icon: BookOpen, path: '/teacher/courses' },
              { title: 'Announcements', icon: Megaphone, path: '/teacher/class/IT2130/announcements' },
              { title: 'Assignments', icon: FileText, path: '/teacher/class/IT2130/assignments' },
              { title: 'Resources', icon: Package, path: '/teacher/class/IT2130/resources' },
              { title: 'Class Dashboard', icon: GraduationCap, path: '/teacher/class/IT2130' },
            ].map((item) => (
              <button
                key={item.title}
                onClick={() => navigate(item.path)}
                className="iiit-card p-6 text-left"
              >
                <item.icon className="text-secondary mb-3" size={22} />
                <h3 className="text-lg font-semibold text-primary mb-3">{item.title}</h3>
                <span className="inline-flex items-center gap-1 text-secondary font-semibold text-sm">
                  Open <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
