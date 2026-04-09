import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Megaphone, Package } from 'lucide-react';

const TeacherHomePage = () => {
  const quickLinks = [
    { title: 'Courses', path: '/teacher/courses', icon: BookOpen, desc: 'All assigned courses and sections.' },
    { title: 'Announcements', path: '/teacher/class/IT2130/announcements', icon: Megaphone, desc: 'Class communication and circulars.' },
    { title: 'Assignments', path: '/teacher/class/IT2130/assignments', icon: FileText, desc: 'Create and manage class tasks.' },
    { title: 'Materials', path: '/teacher/class/IT2130/resources', icon: Package, desc: 'Upload and share course resources.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
          <h1 className="iiit-heading">Faculty Home</h1>
        </div>
      </section>

      <section className="iiit-section">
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

export default TeacherHomePage;
