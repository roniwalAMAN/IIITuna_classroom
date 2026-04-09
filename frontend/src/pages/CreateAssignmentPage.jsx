import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Upload } from 'lucide-react';
import Button from '../components/common/Button';

const CreateAssignmentPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <button onClick={() => navigate(-1)} className="text-secondary inline-flex items-center gap-1 text-sm mb-3">
            <ChevronLeft size={16} /> Back
          </button>
          <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
          <h1 className="iiit-heading">Create Assignment ({id || 'IT2130'})</h1>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container max-w-5xl grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="iiit-card p-6 lg:col-span-2 space-y-4">
            <input className="iiit-input" placeholder="Assignment Title" />
            <input className="iiit-input" placeholder="Course Code" defaultValue={id || 'IT2130'} />
            <input className="iiit-input" placeholder="Due Date" type="date" />
            <textarea className="iiit-input min-h-40" placeholder="Instructions for students" />
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
              <Button variant="primary" onClick={() => navigate(-1)}>
                Publish <Upload size={16} />
              </Button>
            </div>
          </div>

          <aside className="iiit-card p-6">
            <h3 className="text-xl font-semibold text-primary mb-3">Guidelines</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>Use clear title and deadline.</li>
              <li>Attach rubric or instructions.</li>
              <li>Keep submission policy explicit.</li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default CreateAssignmentPage;
