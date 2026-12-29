import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { authService } from './authService';
import { AppLayout } from './components/layout/AppLayout';
import { ROUTES_CONFIG } from './config/routesConfig';
import Home from './Home';
import Login from './Login';


function ProtectedRoute({ children }: { children: ReactNode}) {
  if (!authService.isAuthenticated()) {
    return <Navigate to ={ROUTES_CONFIG.login.path} replace />;
  }
  return children;
}

function PublicOnlyRoute({ children }: { children: ReactNode }){
  if(authService.isAuthenticated()) {
    return <Navigate to={ROUTES_CONFIG.home.path} replace />;
  }
  return children;
}

export default function App() {
  const  defaultRoute = authService.isAuthenticated()
  ? ROUTES_CONFIG.home.path
  : ROUTES_CONFIG.login.path

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to={defaultRoute} replace />}/>
      <Route path={ROUTES_CONFIG.login.path}
      element={ 
        <PublicOnlyRoute>
          <Login />
        </PublicOnlyRoute>
      } />
      <Route element={
        <ProtectedRoute>
          <AppLayout />

        </ProtectedRoute>
      } >
        <Route path = {ROUTES_CONFIG.home.path} element={<Home />} />
        </Route>
      <Route path='*' element={<Navigate to={"/"} replace />}/>
    </Routes>
    </BrowserRouter>
  );
}