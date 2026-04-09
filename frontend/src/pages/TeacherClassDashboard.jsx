import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Megaphone, Package } from 'lucide-react';

const TeacherClassDashboard = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const links = [
    { title: 'Announcements', path: `/teacher/class/${id}/announcements`, icon: Megaphone },
    { title: 'Assignments', path: `/teacher/class/${id}/assignments`, icon: FileText },
    { title: 'Materials', path: `/teacher/class/${id}/resources`, icon: Package },
    { title: 'Course Overview', path: '/teacher/courses', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIIT Una Portal</p>
          <h1 className="iiit-heading">Class Dashboard ({id || 'IT2130'})</h1>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {links.map((item) => (
            <button key={item.title} onClick={() => navigate(item.path)} className="iiit-card p-6 text-left">
              <item.icon className="text-secondary mb-3" size={24} />
              <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
              <span className="inline-flex items-center gap-1 text-secondary font-semibold text-sm">
                Open <ArrowRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TeacherClassDashboard;
