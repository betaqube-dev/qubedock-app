import { Route, Routes } from 'react-router-dom';
import PageContainer from './components/PageContainer';
import { AuthProvider } from './contexts/AuthContext';
import Dashboard from './pages/Dashboard';
import Containers from './pages/Containers';
import Login from './pages/Login';
import ProtectedLayout from './routes/ProtectedLayout';
import { Toaster } from 'sonner';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedLayout />}>
          <Route
            path="/"
            element={
              <PageContainer title="Dashboard" subtitle="Visão geral do cluster">
                <Dashboard />
              </PageContainer>
            }
          />
          <Route
            path="/containers"
            element={
              <PageContainer title="Containers" subtitle="Inventário dos containers em execução">
                <Containers />
              </PageContainer>
            }
          />
        </Route>
      </Routes>
      <Toaster position="top-right" theme="dark" richColors />
    </AuthProvider>
  );
}

export default App;
