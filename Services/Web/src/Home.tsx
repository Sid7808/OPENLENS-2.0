import { useNavigate }  from "react-router-dom";
import { authService } from './authService';
import { LOGIN_CONFIG } from "./config/loginconfig";

export default function Home(){
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate(LOGIN_CONFIG.routes.login, { replace:true });
    };


return(
    <main style={{ padding: '2rem', maxWidth: '640px', margin: '0 auto' }}>
      <h1>Welcome to OpenLens</h1>
      <p style={{ marginTop: '0.5rem' }}>
        Signed in as <strong>{user?.name ?? 'User'}</strong> ({user?.email ?? 'unknown'})
      </p>
      <button
        type="button"
        onClick={handleLogout}
        style={{ marginTop: '1.5rem', padding: '0.6rem 1.2rem', cursor: 'pointer' }}
      >
        Sign out
      </button>
    </main>
  );
}