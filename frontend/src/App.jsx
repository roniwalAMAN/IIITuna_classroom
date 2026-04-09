import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import MainLayout from './components/layout/MainLayout';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen font-sans selection:bg-secondary/30 selection:text-primary overflow-x-hidden">
        <MainLayout>
          <AppRoutes />
        </MainLayout>
      </div>
    </Router>
  );
}

export default App;
