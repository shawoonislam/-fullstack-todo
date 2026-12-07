import { useTheme } from '../useTheme';
import { MoonIcon, SunIcon } from './Icons';

export default function Header({ user, onLogout }) {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className="header">
      <h1 className="logo">TODO</h1>
      <div className="header-actions">
        {user && (
          <div className="user">
            <span>Hi, {user.name}</span>
            <button className="logout" onClick={onLogout}>Log out</button>
          </div>
        )}
        <button
          className="theme-toggle"
          onClick={toggle}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  );
}
