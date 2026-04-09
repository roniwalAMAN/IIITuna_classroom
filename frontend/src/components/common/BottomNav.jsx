import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ClipboardList, PenTool, User } from 'lucide-react';

const BottomNav = ({ role = 'student' }) => {
  const tabs = role === 'student' ? [
    { icon: Home, label: 'Home', path: '/student/home' },
    { icon: ClipboardList, label: 'Courses', path: '/student/courses' },
    { icon: PenTool, label: 'Quizzes', path: '/student/quizzes' },
    { icon: User, label: 'Assign', path: '/student/assignments' },
  ] : [
    { icon: Home, label: 'Home', path: '/teacher/home' },
    { icon: ClipboardList, label: 'Courses', path: '/teacher/courses' },
    { icon: PenTool, label: 'Assignments', path: '/teacher/class/IT2130/assignments' },
    { icon: User, label: 'Resources', path: '/teacher/class/IT2130/resources' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 px-6 flex justify-between items-center z-50 md:hidden">
      {tabs.map((tab) => (
        <NavLink
          key={tab.path}
          to={tab.path}
          className={({ isActive }) => `
            flex flex-col items-center gap-1 transition-all duration-300
            ${isActive ? 'text-primary scale-105' : 'text-slate-500 hover:text-primary'}
          `}
        >
          <tab.icon size={26} strokeWidth={isActive ? 2.5 : 2} />
          <span className="text-[10px] font-semibold tracking-wide">{tab.label}</span>
          <div className={`
             w-1 h-1 rounded-full mt-1 bg-secondary transition-opacity duration-300
             ${isActive ? 'opacity-100' : 'opacity-0'}
          `} />
        </NavLink>
      ))}
    </div>
  );
};

export default BottomNav;
