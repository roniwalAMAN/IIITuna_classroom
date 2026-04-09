import React from 'react';
import { Download, FileText, Plus } from 'lucide-react';

const TeacherMaterialsPage = () => {
  const materials = [
    { title: 'Decision Trees and Entropy', date: '09 Apr 2026' },
    { title: 'Random Forest Notes', date: '08 Apr 2026' },
    { title: 'KNN Tutorial Sheet', date: '07 Apr 2026' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section bg-white border-b border-slate-200">
        <div className="iiit-container flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <p className="iiit-subtitle mb-2">IIIT Una Portal</p>
            <h1 className="iiit-heading">Course Materials</h1>
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded-xl inline-flex items-center gap-2">
            <Plus size={16} /> Add Material
          </button>
        </div>
      </section>

      <section className="iiit-section">
        <div className="iiit-container space-y-4">
          {materials.map((item) => (
            <article key={item.title} className="iiit-card p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3">
                <FileText className="text-secondary" size={20} />
                <div>
                  <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                  <p className="text-sm text-slate-600">Uploaded on {item.date}</p>
                </div>
              </div>
              <button className="bg-secondary text-white px-4 py-2 rounded-xl inline-flex items-center gap-2 w-fit">
                <Download size={16} /> Download
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TeacherMaterialsPage;
