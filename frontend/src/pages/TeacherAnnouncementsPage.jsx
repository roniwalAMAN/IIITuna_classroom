import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Edit, Megaphone } from 'lucide-react';

const TeacherAnnouncementsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const announcements = [
    { date: '09 Apr 2026 10:00 AM', text: 'Class test will be conducted on Friday in lab room 2.' },
    { date: '08 Apr 2026 04:00 PM', text: 'Submit assignment 2 before 11:59 PM on Monday.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <p className="iiit-subtitle mb-2">IIIT Una Portal</p>
            <h1 className="iiit-heading">Announcements ({id || 'IT2130'})</h1>
          </div>
          <button
            onClick={() => navigate(`/teacher/class/${id}/announcements/new`)}
            className="bg-primary text-white px-4 py-2 rounded-xl inline-flex items-center gap-2"
          >
            <Edit size={16} /> New Announcement
          </button>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container max-w-4xl space-y-4">
          {announcements.map((item) => (
            <article key={item.date} className="iiit-card p-6">
              <div className="inline-flex items-center gap-2 text-secondary mb-2">
                <Megaphone size={16} />
                <span className="text-sm font-semibold">{item.date}</span>
              </div>
              <p className="text-slate-700">{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TeacherAnnouncementsPage;
