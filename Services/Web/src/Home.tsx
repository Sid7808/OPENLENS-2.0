import { authService } from './authService';
import { NAVBAR_CONFIG } from './config/navbarConfig';

export default function Home() {
  const user = authService.getCurrentUser();

  return (
    <section>
      <h1>{user?.name ?? NAVBAR_CONFIG.user.fallbackName}</h1>
      <p>{user?.email ?? NAVBAR_CONFIG.user.fallbackEmail}</p>
    </section>
  );
}