import React from 'react';
import { GlassToaster } from '@/components/liquid-glass/glass-toast';
import { MainLayout } from './layouts/MainLayout';
import { ErrorBoundary } from './components/common/ErrorBoundary';

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <MainLayout />
      <GlassToaster
        side="top"
        align="center"
        title="Notifikasi"
        labels={{ less: 'Tutup', clear: 'Hapus Semua' }}
      />
    </ErrorBoundary>
  );
};

export default App;
