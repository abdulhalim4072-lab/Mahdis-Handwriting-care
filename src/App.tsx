import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { PublicHomepage } from './components/public/PublicHomepage';
import { StudentPortal } from './components/student/StudentPortal';
import { TeacherPanel } from './components/teacher/TeacherPanel';
import { AdminPanel } from './components/admin/AdminPanel';

function MainLayout() {
  const { role } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Header />
      
      <main className="flex-1">
        {role === 'public' && <PublicHomepage />}
        {role === 'student' && <StudentPortal />}
        {role === 'teacher' && <TeacherPanel />}
        {role === 'admin' && <AdminPanel />}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
