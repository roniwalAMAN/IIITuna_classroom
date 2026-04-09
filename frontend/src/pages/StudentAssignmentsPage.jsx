import React, { useState } from 'react';
import { Clock, FileText } from 'lucide-react';
import AssignmentCard from '../components/dashboard/AssignmentCard';

const StudentAssignmentsPage = () => {
  const [activeTab, setActiveTab] = useState('current');

  const current = [
    { title: 'Process Synchronization Report', subject: 'CS3102', dueDate: '25/04/2026' },
    { title: 'Cloud Deployment Exercise', subject: 'CS3141', dueDate: '30/04/2026' },
  ];

  const archived = [
    { title: 'Operating Systems Lab 1', subject: 'CS3102', dueDate: '10/03/2026' },
  ];

  const items = activeTab === 'current' ? current : archived;

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIIT Una Portal</p>
          <h1 className="iiit-heading">Assignments</h1>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container">
          <div className="flex flex-wrap gap-3 mb-6">
            <button onClick={() => setActiveTab('current')} className={`px-4 py-2 rounded-xl border ${activeTab === 'current' ? 'bg-primary text-white border-primary' : 'bg-white border-slate-300 text-slate-700'}`}>
              <span className="inline-flex items-center gap-2"><Clock size={16} /> Current</span>
            </button>
            <button onClick={() => setActiveTab('archived')} className={`px-4 py-2 rounded-xl border ${activeTab === 'archived' ? 'bg-primary text-white border-primary' : 'bg-white border-slate-300 text-slate-700'}`}>
              <span className="inline-flex items-center gap-2"><FileText size={16} /> Archived</span>
            </button>
          </div>

          <div className="space-y-4">
            {items.map((assignment) => (
              <AssignmentCard key={assignment.title} {...assignment} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentAssignmentsPage;
