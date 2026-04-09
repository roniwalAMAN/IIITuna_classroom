import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Plus } from 'lucide-react';
import AssignmentCard from '../components/dashboard/AssignmentCard';

const TeacherAssignmentHubPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const assignments = [
    { title: 'Cloud Architecture Design', subject: id || 'CS3141', dueDate: '20/04/2026' },
    { title: 'Distributed Systems Evaluation', subject: id || 'CS3141', dueDate: '30/04/2026' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <p className="iiit-subtitle mb-2">IIIT Una Portal</p>
            <h1 className="iiit-heading">Assignment Hub ({id || 'IT2130'})</h1>
          </div>
          <button
            onClick={() => navigate(`/teacher/class/${id}/assignments/new`)}
            className="bg-primary text-white px-4 py-2 rounded-xl inline-flex items-center gap-2"
          >
            <Plus size={16} /> Create Assignment
          </button>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container space-y-4">
          {assignments.map((item) => (
            <AssignmentCard key={item.title} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default TeacherAssignmentHubPage;
