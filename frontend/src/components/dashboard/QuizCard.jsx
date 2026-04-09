import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, HelpCircle, ArrowRight, Calendar } from 'lucide-react';

const QuizCard = ({ title, course, date, duration, questions, syllabus, type = 'upcoming' }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/student/quiz/test`)}
      className="iiit-card p-6 flex flex-col md:flex-row gap-6 items-start md:items-center group cursor-pointer"
    >
      <div className="bg-slate-50 border border-slate-200 p-5 rounded-xl flex flex-col items-center justify-center min-w-[130px] group-hover:bg-primary group-hover:text-white transition-all duration-300">
        <HelpCircle size={32} className="text-secondary mb-2" />
      <span className="text-xs font-semibold tracking-wide">{course}</span>
      </div>

      <div className="flex-grow">
        <div className="flex flex-wrap items-center gap-4 mb-4">
        <h3 className="text-2xl font-semibold text-primary group-hover:text-secondary transition-colors">{title}</h3>
            {type === 'upcoming' && (
          <span className="bg-amber-50 text-secondary px-3 py-1 rounded-full text-[10px] font-semibold border border-amber-200">Open</span>
            )}
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col">
          <span className="text-[10px] font-semibold uppercase text-slate-500 tracking-wide mb-1">Schedule</span>
          <div className="flex items-center gap-2 text-primary font-medium">
                    <Calendar size={14} className="text-secondary" />
                    <span>{date}</span>
                </div>
            </div>
            <div className="flex flex-col">
          <span className="text-[10px] font-semibold uppercase text-slate-500 tracking-wide mb-1">Duration</span>
          <div className="flex items-center gap-2 text-primary font-medium">
                    <Clock size={14} className="text-secondary" />
                    <span>{duration} Hours</span>
                </div>
            </div>
            <div className="flex flex-col">
          <span className="text-[10px] font-semibold uppercase text-slate-500 tracking-wide mb-1">Volume</span>
          <div className="flex items-center gap-2 text-primary font-medium">
                    <HelpCircle size={14} className="text-secondary" />
                    <span>{questions} Questions</span>
                </div>
            </div>
            <div className="flex flex-col">
          <span className="text-[10px] font-semibold uppercase text-slate-500 tracking-wide mb-1">Syllabus Area</span>
          <span className="text-primary font-medium truncate max-w-[200px]">{syllabus}</span>
            </div>
        </div>
      </div>

      <div className="w-full md:w-auto flex justify-end">
      <button className="bg-primary text-white p-3 rounded-xl shadow-md group-hover:translate-x-1 transition-transform">
            <ArrowRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default QuizCard;
