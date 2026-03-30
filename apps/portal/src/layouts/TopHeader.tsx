import type { ChangeEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { SearchBar } from '@remide/ui';
import { Menu } from 'lucide-react';

interface TopHeaderProps {
  onMenuToggle: () => void;
}

export default function TopHeader({ onMenuToggle }: TopHeaderProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  return (
    <header className="portal-header">
      <button
        className="portal-header__menu-btn"
        onClick={onMenuToggle}
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      <Link to="/" className="portal-header__brand">
        RemiDe Institute
      </Link>

      <div className="portal-header__search">
        <SearchBar
          placeholder="Search content, entities, jurisdictions…"
          value={query}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.currentTarget.value)}
          onSearch={(q: string) => {
            if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
          }}
        />
      </div>

      <div className="portal-header__actions">
        <Link to="/login" className="st-btn st-btn-outline st-btn-sm">
          Log in
        </Link>
      </div>
    </header>
  );
}
