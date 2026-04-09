import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

const TeacherCoursesPage = () => {
  const navigate = useNavigate();

  const classes = [
    { subject: 'Fundamentals of Data Science', section: 'IT-E', code: 'IT2130' },
    { subject: 'Cloud Computing and Applications', section: 'IT-E', code: 'CS3141' },
    { subject: 'Design and Analysis of Algorithms', section: 'IT-B', code: 'IT3103' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
          <h1 className="iiit-heading">Teacher Courses</h1>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container">
          <h2 className="text-2xl font-semibold text-primary mb-6">Assigned Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((cls) => (
              <button
                key={cls.code}
                onClick={() => navigate(`/teacher/class/${cls.code}`)}
                className="iiit-card p-6 text-left"
              >
                <BookOpen className="text-secondary mb-3" size={22} />
                <h3 className="text-xl font-semibold text-primary mb-1">{cls.subject}</h3>
                <p className="text-slate-600 text-sm mb-4">Section {cls.section} | {cls.code}</p>
                <span className="inline-flex items-center gap-1 text-secondary font-semibold text-sm">
                  Open Course <ArrowRight size={14} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeacherCoursesPage;
