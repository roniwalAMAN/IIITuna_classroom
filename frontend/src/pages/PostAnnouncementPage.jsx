import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Send } from 'lucide-react';
import Button from '../components/common/Button';

const PostAnnouncementPage = () => {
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
          <h1 className="iiit-heading">Post Announcement ({id || 'IT2130'})</h1>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container max-w-4xl">
          <div className="iiit-card p-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Announcement Message</label>
            <textarea className="iiit-input min-h-56" placeholder="Write the announcement for students..." />
            <div className="mt-4 flex justify-end">
              <Button variant="primary" onClick={() => navigate(-1)}>
                Publish <Send size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PostAnnouncementPage;
