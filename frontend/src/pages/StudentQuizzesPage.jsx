import React, { useState } from 'react';
import { Calendar, History } from 'lucide-react';
import QuizCard from '../components/dashboard/QuizCard';

const StudentQuizzesPage = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingQuizzes = [
    { title: 'Differential Equations Quiz', course: 'MA2101', date: '14 Apr 2026', duration: '1', questions: '20', syllabus: 'Differential Equations' },
  ];

  const pastQuizzes = [
    { title: 'Operating Systems Quiz', course: 'CS3102', date: '05 Mar 2026', duration: '1', questions: '15', syllabus: 'Scheduling and Deadlocks' },
  ];

  const currentQuizzes = activeTab === 'upcoming' ? upcomingQuizzes : pastQuizzes;

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIIT Una Portal</p>
          <h1 className="iiit-heading">Quizzes</h1>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container">
          <div className="flex flex-wrap gap-3 mb-6">
            <button onClick={() => setActiveTab('upcoming')} className={`px-4 py-2 rounded-xl border ${activeTab === 'upcoming' ? 'bg-primary text-white border-primary' : 'bg-white border-slate-300 text-slate-700'}`}>
              <span className="inline-flex items-center gap-2"><Calendar size={16} /> Upcoming</span>
            </button>
            <button onClick={() => setActiveTab('past')} className={`px-4 py-2 rounded-xl border ${activeTab === 'past' ? 'bg-primary text-white border-primary' : 'bg-white border-slate-300 text-slate-700'}`}>
              <span className="inline-flex items-center gap-2"><History size={16} /> Past</span>
            </button>
          </div>

          <div className="space-y-4">
            {currentQuizzes.map((quiz) => (
              <QuizCard key={quiz.title} {...quiz} type={activeTab} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentQuizzesPage;
