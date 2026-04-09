import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const Navbar = ({ role }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const authPaths = ['/auth-selector', '/login', '/signup', '/login/student', '/login/teacher'];
  const isAuthPage = authPaths.includes(location.pathname);
  const classMatch = location.pathname.match(/\/teacher\/class\/([^/]+)/);
  const activeClassId = classMatch?.[1] || 'IT2130';

  const navLinks = isAuthPage
    ? [
      { title: 'Home', path: '/' },
      { title: 'Portal', path: '/auth-selector' },
    ]
    : role === 'student'
      ? [
        { title: 'Dashboard', path: '/student/home' },
        { title: 'Courses', path: '/student/courses' },
        { title: 'Assignments', path: '/student/assignments' },
        { title: 'Profile', path: '/student/profile' },
      ]
      : role === 'teacher'
        ? [
          { title: 'Dashboard', path: '/teacher/home' },
          { title: 'Courses', path: '/teacher/courses' },
          { title: 'Assignments', path: `/teacher/class/${activeClassId}/assignments` },
          { title: 'Materials', path: `/teacher/class/${activeClassId}/resources` },
        ]
        : [
          { title: 'Home', path: '/' },
          { title: 'Portal', path: '/auth-selector' },
        ];

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-slate-200">
      <div className="iiit-container px-6 md:px-12 lg:px-20 h-20 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img src="/iiitu-logo.png" alt="IIIT Una" className="w-11 h-11 rounded-full object-cover" />
          <div className="leading-tight">
            <p className="text-lg md:text-xl font-bold text-primary">IIITU Classroom</p>
            <p className="text-xs text-slate-500">IIIT Una Portal</p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end
              className={({ isActive }) => twMerge(
                'text-sm font-semibold tracking-wide border-b-2 pb-1 transition-colors',
                isActive ? 'text-primary border-secondary' : 'text-slate-600 border-transparent hover:text-primary'
              )}
            >
              {link.title}
            </NavLink>
          ))}
        </div>

        <button className="md:hidden text-primary" onClick={() => setIsOpen((prev) => !prev)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div className={twMerge(
        'md:hidden bg-white border-t border-slate-200 px-6 transition-all duration-300 overflow-hidden',
        isOpen ? 'max-h-72 py-4' : 'max-h-0 py-0'
      )}>
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end
            className="block py-2 text-slate-700 font-semibold"
          >
            {link.title}
          </NavLink>
        ))}
        {role === 'guest' && !isAuthPage && (
          <Link to="/auth-selector" className="mt-2 inline-block w-full text-center bg-primary text-white py-2 rounded-xl">
            IIIT Una Portal
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
