import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardList, FileText, User } from 'lucide-react';

const StudentHomePage = () => {
  const quickLinks = [
    { title: 'Courses', path: '/student/courses', icon: BookOpen, desc: 'View enrolled subjects and class cards.' },
    { title: 'Quizzes', path: '/student/quizzes', icon: ClipboardList, desc: 'Upcoming and past quiz records.' },
    { title: 'Assignments', path: '/student/assignments', icon: FileText, desc: 'Submission deadlines and status.' },
    { title: 'Profile', path: '/student/profile', icon: User, desc: 'Student details and contact info.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
          <h1 className="iiit-heading mb-2">Student Home</h1>
          <p className="text-slate-600">Welcome back. Track your classes and academic progress from one place.</p>
        </div>
      </section>

      <section className="iiit-section bg-background">
        <div className="iiit-container">
          <h2 className="text-2xl font-semibold text-primary mb-6">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinks.map((item) => (
              <Link key={item.title} to={item.path} className="iiit-card p-6 block">
                <item.icon className="text-secondary mb-3" size={22} />
                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 mb-4">{item.desc}</p>
                <span className="inline-flex items-center gap-1 text-secondary font-semibold text-sm">
                  Open <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentHomePage;
