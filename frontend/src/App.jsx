import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { useAuthStore } from './store/useAuthstore';
import MainPage from './page/MainPage';
import {GovernanceDashboardPage} from "./page/GovernanceDashboardPage"
import { EducatorPortalPage } from "./page/EducatorPortalPage"
import { StudentPortalPage } from "./page/StudentPortalPage"

function App() {


  const authUser = useAuthStore((state) => state.authUser);
  const isCheckingAuth = useAuthStore((state) => state.isCheckingAuth);
  const authCheckError = useAuthStore((state) => state.authCheckError);
  const checkAuth = useAuthStore((state) => state.checkAuth);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) {
    return <div role="status">Checking your session...</div>;
  }

  if (authCheckError) {
    return <div role="alert">{authCheckError}</div>;
  }

  return (
    <div>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/admin" element={authUser?.role === 'admin' ? <GovernanceDashboardPage /> : <Navigate to="/" />} />
        <Route path="/educator" element={authUser?.role === 'educator' ? <EducatorPortalPage /> : <Navigate to="/" />} />
        <Route path="/student" element={authUser?.role === 'student' ? <StudentPortalPage /> : <Navigate to="/" />} />
      </Routes>
    </div>
  )
}

export default App
