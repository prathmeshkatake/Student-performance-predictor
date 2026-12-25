import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { LogIn, LogOut, Menu, TrendingUp, UserPlus, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/predict', label: 'Predict' },
  { to: '/results', label: 'Results' },
  { to: '/about', label: 'About' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, isAuthenticated, signOut } = useAuth();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  return (
    <header className={`edu-nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container edu-nav">
        <Link to="/" className="edu-brand" aria-label="EduPulse home">
          <span className="edu-brand-mark" aria-hidden="true">
            <TrendingUp size={19} strokeWidth={2.5} />
          </span>
          <span className="edu-brand-text">
            Edu<span className="text-gradient">Pulse</span>
          </span>
        </Link>

        <nav className="edu-nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `edu-nav-link ${isActive ? 'is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="edu-nav-cta">
          {isAuthenticated ? (
            <div className="edu-user-pill">
              <span className="edu-user-avatar" aria-hidden="true">
                {initials}
              </span>
              <span className="edu-user-name">{user.name.split(' ')[0]}</span>
              <button
                type="button"
                className="edu-signout-btn"
                onClick={signOut}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <div className="edu-auth-btns">
              <Link to="/signin" className="edu-nav-ghost-btn">
                <LogIn size={14} aria-hidden="true" />
                <span>Sign In</span>
              </Link>
              <Link to="/signup" className="edu-nav-btn">
                <UserPlus size={14} aria-hidden="true" />
                <span>Create Account</span>
              </Link>
            </div>
          )}

          <button
            type="button"
            className="edu-nav-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="edu-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="container edu-mobile-links">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `edu-mobile-link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}

            {isAuthenticated ? (
              <button type="button" className="edu-mobile-signout" onClick={signOut}>
                <LogOut size={16} />
                <span>Sign Out ({user.name})</span>
              </button>
            ) : (
              <div className="edu-mobile-auth-row">
                <Link to="/signin" className="edu-btn edu-btn-secondary edu-btn-sm">
                  <LogIn size={15} /> Sign In
                </Link>
                <Link to="/signup" className="edu-btn edu-btn-primary edu-btn-sm">
                  <UserPlus size={15} /> Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
