import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

// TODO(@remide/ui): Replace with HeaderSearch, Button from @remide/ui

interface TopHeaderProps {
  onMenuToggle: () => void;
}

export default function TopHeader({ onMenuToggle }: TopHeaderProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="inst-app-header inst-header">
      {/* Column 1: aligns with sidebar rail (desktop) */}
      <div className="inst-header__rail" aria-hidden="true" />
      <div className="inst-header__track">
        <div className="inst-header__inner">
          <div className="inst-header__left">
            <button className="inst-header__menu-btn" onClick={onMenuToggle} aria-label="Toggle sidebar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <Link to="/" className="inst-header__brand">
              RemiDe Institute
            </Link>
          </div>

          <div className="inst-header__search-wrap">
            <form className="inst-header__search" role="search" onSubmit={handleSubmit}>
              <svg className="inst-header__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                type="search"
                placeholder="Search content, entities, jurisdictions…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search"
              />
            </form>
          </div>

          <div className="inst-header__actions">
            <Link to="/login" className="inst-header__login">Log in</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
