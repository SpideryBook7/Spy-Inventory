import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './store/useAuthStore';
import { useAppStore } from './store/useAppStore';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { Dashboard } from './pages/Dashboard';
import { Inventory } from './pages/Inventory';
import { POS } from './pages/POS';
import { SalesHistory } from './pages/History';
import { Settings } from './pages/Settings';
import { Checklists } from './pages/Checklists';
import { Movements } from './pages/Movements';
import { Suppliers } from './pages/Suppliers';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

function App() {
  const { fetchData, clearData } = useAppStore();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchData();
    } else {
      clearData();
    }
  }, [isAuthenticated, user, fetchData, clearData]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="pos" element={<POS />} />
            <Route path="movements" element={<Movements />} />
            <Route path="suppliers" element={<Suppliers />} />
            <Route path="history" element={<SalesHistory />} />
            <Route path="settings" element={<Settings />} />
            <Route path="checklists" element={<Checklists />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
