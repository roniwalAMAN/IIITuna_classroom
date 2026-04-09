import React from 'react';
import { Search } from 'lucide-react';
import ClassCard from '../components/dashboard/ClassCard';
import { studentCourses } from '../data/courses';

const StudentCoursesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
          <h1 className="iiit-heading mb-2">Student Courses</h1>
          <p className="text-slate-600">All enrolled courses in one place.</p>
        </div>
      </section>

      <section className="iiit-section bg-background">
        <div className="iiit-container">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl font-semibold text-primary">My Courses</h2>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="iiit-input pl-10" type="text" placeholder="Search courses" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentCourses.map((cls) => (
              <ClassCard key={cls.id} {...cls} navigateTo={`/student/course/${cls.id}`} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentCoursesPage;
