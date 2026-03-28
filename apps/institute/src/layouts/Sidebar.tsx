import { NavLink } from 'react-router-dom';

// TODO(@remide/ui): Replace with SidebarNav component from @remide/ui

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

interface NavGroup {
  label: string;
  items: { to: string; label: string; badge?: string }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'INTEL',
    items: [
      { to: '/research', label: 'Research' },
      { to: '/perspectives', label: 'Perspectives' },
      { to: '/explains', label: 'Explains' },
      { to: '/library', label: 'Library' },
      { to: '/archive', label: 'Archive' },
    ],
  },
  {
    label: 'DATA',
    items: [
      { to: '/data/entities', label: 'Entities' },
      { to: '/data/jurisdictions', label: 'Jurisdictions' },
      { to: '/data/map', label: 'World Map' },
    ],
  },
  {
    label: 'REMIDE',
    items: [
      { to: '/remide/how-it-works', label: 'How It Works' },
      { to: '/remide/marketplace', label: 'Marketplace' },
      { to: '/remide/alternatives', label: 'Alternatives' },
      { to: '/remide/participants', label: 'Participants' },
      { to: '/remide/story', label: 'Story' },
      { to: '/remide/stakeholders', label: 'Stakeholders' },
      { to: '/remide/faq', label: 'FAQ' },
      { to: '/remide/contact', label: 'Contact' },
    ],
  },
];

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="inst-sidebar-overlay" onClick={onToggle} />
      )}

      <aside className={`inst-sidebar ${isOpen ? 'inst-sidebar--open' : ''}`}>
        <nav className="inst-sidebar__nav" aria-label="Primary">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="inst-sidebar__group">
              <span className="inst-sidebar__group-label">{group.label}</span>
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inst-sidebar__link ${isActive ? 'inst-sidebar__link--active' : ''}`
                  }
                >
                  {item.label}
                  {item.badge && <span className="inst-sidebar__badge">{item.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="inst-sidebar__footer">
          <a href="https://remide.xyz" target="_blank" rel="noopener noreferrer" className="inst-sidebar__external">
            remide.xyz →
          </a>
        </div>
      </aside>
    </>
  );
}
