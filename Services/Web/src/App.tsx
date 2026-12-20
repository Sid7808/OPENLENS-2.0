import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { authService } from './authService';
import {  LOGIN_CONFIG } from './config/loginconfig';
import Home from './Home';
import Login from './Login';


function ProtectedRoute({ children }: { children: ReactNode}) {
  if (!authService.isAuthenticated()) {
    return <Navigate to ={LOGIN_CONFIG.routes.login} replace />;
  }
  return children;
}

function PublicOnlyRoute({ children }: { children: ReactNode }){
  if(authService.isAuthenticated()) {
    return <Navigate to={LOGIN_CONFIG.routes.home} replace />;
  }
  return children;
}

export default function App() {
  const  defaultRoute = authService.isAuthenticated()
  ? LOGIN_CONFIG.routes.home :
  LOGIN_CONFIG.routes.login;  

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to={defaultRoute} replace />}/>
      <Route path={LOGIN_CONFIG.routes.login}
      element={ 
        <PublicOnlyRoute>
          <Login />
        </PublicOnlyRoute>
      } />
      <Route path={LOGIN_CONFIG.routes.home}
      element={
        <ProtectedRoute>
          <Home />

        </ProtectedRoute>
      } />
      <Route path='*' element={<Navigate to={"/"} replace />}/>
    </Routes>
    </BrowserRouter>
  )
}