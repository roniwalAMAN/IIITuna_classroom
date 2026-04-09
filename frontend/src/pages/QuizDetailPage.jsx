import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';

const QuizDetailPage = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);

  const options = ['2.24', '3.12', '4.02', '5.86'];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
            <h1 className="iiit-heading">Operating Systems Quiz</h1>
          </div>
          <div className="iiit-card px-4 py-3 inline-flex items-center gap-2">
            <Clock size={16} className="text-secondary" />
            <span className="font-semibold text-primary">Time Left: 09:30</span>
          </div>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 iiit-card p-6">
            <p className="text-sm text-slate-500 mb-2">Question 4 of 10</p>
            <h2 className="text-2xl font-semibold text-primary mb-4">Select the correct waiting-time value from the given data.</h2>
            <p className="text-slate-700 mb-6">Based on the process scheduling matrix shown below, choose the correct numerical answer.</p>

            <img src="https://media.geeksforgeeks.org/wp-content/uploads/20210212170305/Scheduling1.png" alt="Scheduling" className="w-full max-w-2xl border border-slate-200 rounded-xl mb-6" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {options.map((option, idx) => (
                <button
                  key={option}
                  onClick={() => setSelectedOption(idx)}
                  className={`text-left border rounded-xl px-4 py-3 transition-colors ${selectedOption === idx ? 'bg-primary text-white border-primary' : 'bg-white text-slate-700 border-slate-300 hover:border-primary'}`}
                >
                  Option {String.fromCharCode(65 + idx)}: {option}
                </button>
              ))}
            </div>

            <div className="flex justify-between mt-6">
              <Button variant="outline" onClick={() => navigate(-1)}>
                <ChevronLeft size={16} /> Previous
              </Button>
              <Button variant="primary" onClick={() => navigate('/student/quizzes')}>
                Next <ChevronRight size={16} />
              </Button>
            </div>
          </div>

          <aside className="iiit-card p-6">
            <h3 className="text-xl font-semibold text-primary mb-4">Quiz Info</h3>
            <ul className="space-y-2 text-slate-700 text-sm">
              <li>Total Questions: 10</li>
              <li>Marks: +4 / -1</li>
              <li>Difficulty: Medium</li>
              <li>Topic: Scheduling</li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default QuizDetailPage;
