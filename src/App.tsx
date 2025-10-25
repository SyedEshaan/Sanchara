import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { MapPage } from './components/MapPage';
import { AddLocationPage } from './components/AddLocationPage';
import { SettingsPage } from './components/SettingsPage';

type Page = 'landing' | 'auth' | 'dashboard' | 'map' | 'add-location' | 'settings';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [selectedMode, setSelectedMode] = useState<'blind' | 'deaf'>('blind');

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (currentPage === 'auth') {
      return (
        <AuthPage
          initialMode={selectedMode}
          onBack={() => setCurrentPage('landing')}
        />
      );
    }
    return (
      <LandingPage
        onSelectMode={(mode) => {
          setSelectedMode(mode);
          setCurrentPage('auth');
        }}
      />
    );
  }

  switch (currentPage) {
    case 'map':
      return <MapPage onBack={() => setCurrentPage('dashboard')} />;
    case 'add-location':
      return <AddLocationPage onBack={() => setCurrentPage('dashboard')} />;
    case 'settings':
      return <SettingsPage onBack={() => setCurrentPage('dashboard')} />;
    default:
      return <Dashboard onNavigate={setCurrentPage} />;
  }
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
