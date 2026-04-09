import React from 'react';
import { Calendar, FileText, ArrowRight } from 'lucide-react';

const AssignmentCard = ({ title, subject, dueDate }) => {
  return (
    <div className="iiit-card p-6 flex flex-col md:flex-row gap-6 items-center group cursor-pointer">
      <div className="w-14 h-14 bg-slate-50 text-secondary rounded-xl flex items-center justify-center border border-slate-200 group-hover:bg-primary group-hover:text-white transition-all">
        <FileText size={28} />
      </div>

      <div className="flex-grow text-center md:text-left">
        <h3 className="text-xl font-semibold text-primary mb-2 group-hover:text-secondary transition-colors line-clamp-1">{title}</h3>
        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
                <span className="text-secondary">Subject:</span>
                <span className="text-slate-600">{subject}</span>
            </div>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
                <Calendar size={14} className="text-secondary" />
                <span className="text-secondary">Deadline:</span>
                <span className="text-slate-600 font-black">{dueDate}</span>
            </div>
        </div>
      </div>

      <button className="bg-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#172c68] transition-all">
        View <ArrowRight size={14} />
      </button>
    </div>
  );
};

export default AssignmentCard;
