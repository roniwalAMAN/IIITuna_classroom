import React from 'react';
import { Calendar, Mail, MapPin, Phone, ShieldCheck, User } from 'lucide-react';

const StudentProfilePage = () => {
  const rows = [
    { icon: User, label: 'Name', value: 'Madhav Sharma' },
    { icon: ShieldCheck, label: 'Enrollment', value: '209302295' },
    { icon: Mail, label: 'Email', value: 'madhav.sharma@iiitu.ac.in' },
    { icon: Phone, label: 'Contact', value: '+91 95214 60261' },
    { icon: Calendar, label: 'Session', value: '2022 - 2026' },
    { icon: MapPin, label: 'Campus', value: 'IIIT Una, Himachal Pradesh' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container">
          <p className="iiit-subtitle mb-2">IIITU Dashboard</p>
          <h1 className="iiit-heading">Student Profile</h1>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="iiit-card p-6 lg:col-span-1 text-center">
            <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400" alt="Student" className="w-32 h-32 rounded-full object-cover mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-primary">Madhav Sharma</h2>
            <p className="text-slate-600">B.Tech CSE</p>
          </div>

          <div className="iiit-card p-6 lg:col-span-2">
            <h3 className="text-xl font-semibold text-primary mb-4">Profile Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rows.map((item) => (
                <div key={item.label} className="border border-slate-200 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-secondary mb-1">
                    <item.icon size={16} />
                    <span className="text-sm font-semibold">{item.label}</span>
                  </div>
                  <p className="text-slate-700">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentProfilePage;
