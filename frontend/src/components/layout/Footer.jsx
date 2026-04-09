import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="iiit-section">
        <div className="iiit-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/iiitu-logo.png" alt="IIIT Una" className="w-12 h-12 rounded-full bg-white" />
              <div>
                <p className="font-bold text-lg">IIITU Classroom</p>
                <p className="text-xs text-slate-200">Indian Institute of Information Technology, Una</p>
              </div>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Academic portal for structured classroom management, coursework, assessments, and official communication.
            </p>
          </div>

          <div>
            <h4 className="text-secondary font-semibold mb-3">Portal Links</h4>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>IIIT Una Portal</li>
              <li>IIITU Dashboard</li>
              <li>Student Services</li>
              <li>Faculty Services</li>
            </ul>
          </div>

          <div>
            <h4 className="text-secondary font-semibold mb-3">Campus</h4>
            <p className="text-sm text-slate-200">Saloh, Una, Himachal Pradesh 177209</p>
          </div>

          <div>
            <h4 className="text-secondary font-semibold mb-3">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 shrink-0" />
                <span>Indian Institute of Information Technology Una</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0" />
                <span>+91 1975 257917</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0" />
                <span>info@iiitu.ac.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="iiit-container mt-10 pt-6 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-200">
          <p>© 2026 IIIT Una Portal. All rights reserved.</p>
          <p>IIITU Dashboard | Academic Session Services</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
