import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ArrowRight } from 'lucide-react';

const ClassCard = ({ subject, id, teacher, image, navigateTo }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(navigateTo || `/student/course/${id}`)}
      className="iiit-card group cursor-pointer"
    >
      <div className="h-44 overflow-hidden relative border-b border-slate-200">
        <img 
            src={image || "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800"} 
            alt={subject} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-lg text-xs font-semibold tracking-wide">
            {id}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-primary mb-3 group-hover:text-secondary transition-colors h-14 line-clamp-2">
            {subject}
        </h3>
        <div className="flex items-center gap-3 text-slate-600 text-sm border-t border-slate-200 pt-4">
            <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-primary border border-slate-200">
                <User size={18} />
            </div>
            <span>{teacher}</span>
            <div className="ml-auto flex items-center gap-1 text-secondary opacity-0 group-hover:opacity-100 transition-opacity">
                Enter <ArrowRight size={14} />
            </div>
        </div>
      </div>
    </div>
  );
};

export default ClassCard;
