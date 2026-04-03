import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAscendStore } from './store';
import { Sidebar } from './components/layout';
import {
  Arena,
  Overman,
  Paths,
  Disciplines,
  Reflection,
  Evolution,
  Settings,
  Onboarding,
} from './pages';
import './App.css';

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0B0B0D]">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="transition-all duration-300">
        {children}
      </div>
    </div>
  );
}

function App() {
  const { isOnboarded } = useAscendStore();
  
  // Show onboarding if not completed
  if (!isOnboarded) {
    return (
      <div className="min-h-screen bg-[#0B0B0D]">
        <div className="grain-overlay" />
        <Onboarding />
      </div>
    );
  }
  
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout>
              <Arena />
            </AppLayout>
          }
        />
        <Route
          path="/overman"
          element={
            <AppLayout>
              <Overman />
            </AppLayout>
          }
        />
        <Route
          path="/paths"
          element={
            <AppLayout>
              <Paths />
            </AppLayout>
          }
        />
        <Route
          path="/disciplines"
          element={
            <AppLayout>
              <Disciplines />
            </AppLayout>
          }
        />
        <Route
          path="/reflection"
          element={
            <AppLayout>
              <Reflection />
            </AppLayout>
          }
        />
        <Route
          path="/evolution"
          element={
            <AppLayout>
              <Evolution />
            </AppLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <AppLayout>
              <Settings />
            </AppLayout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
