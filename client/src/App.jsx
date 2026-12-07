import { useAuth } from './AuthContext';
import AuthForm from './components/AuthForm';
import TodoPage from './components/TodoPage';

export default function App() {
  const { user, checking } = useAuth();

  if (checking) return <p className="muted">Loading…</p>;
  return user ? <TodoPage /> : <AuthForm />;
}
