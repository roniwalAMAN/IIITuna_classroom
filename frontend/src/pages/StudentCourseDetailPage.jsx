import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { BookOpen, ClipboardList, FileText, UserCircle2 } from 'lucide-react';
import { getStudentCourseById } from '../data/courses';

const StudentCourseDetailPage = () => {
  const { id } = useParams();
  const course = getStudentCourseById(id);

  if (!course) {
    return <Navigate to="/student/courses" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="lg:col-span-2">
            <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
            <h1 className="iiit-heading mb-2">{course.subject}</h1>
            <p className="text-slate-600">Course Code: {course.id}</p>
            <div className="mt-4 inline-flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-slate-700">
              <UserCircle2 size={18} className="text-secondary" />
              Teacher: {course.teacher}
            </div>
          </div>
          <div className="iiit-card p-3">
            <img src={course.image} alt={course.subject} className="w-full h-44 object-cover rounded-lg" />
          </div>
        </div>
      </section>

      <section className="iiit-section bg-background">
        <div className="iiit-container grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="iiit-card p-5">
            <h2 className="text-lg font-semibold text-primary mb-3">Course Information</h2>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>Section: {course.section}</li>
              <li>Semester: {course.semester}</li>
              <li>Credits: {course.credits}</li>
            </ul>
          </article>

          <Link to={`/student/quizzes?class=${course.id}`} className="iiit-card p-5 block">
            <ClipboardList className="text-secondary mb-3" size={22} />
            <h3 className="text-lg font-semibold text-primary mb-2">Course Quizzes</h3>
            <p className="text-sm text-slate-600">Open quizzes related to this course.</p>
          </Link>

          <Link to="/student/assignments" className="iiit-card p-5 block">
            <FileText className="text-secondary mb-3" size={22} />
            <h3 className="text-lg font-semibold text-primary mb-2">Course Assignments</h3>
            <p className="text-sm text-slate-600">View and submit assignment tasks.</p>
          </Link>
        </div>

        <div className="iiit-container mt-6">
          <Link to="/student/courses" className="inline-flex items-center gap-2 text-primary font-semibold">
            <BookOpen size={16} /> Back to all courses
          </Link>
        </div>
      </section>
    </div>
  );
};

export default StudentCourseDetailPage;
