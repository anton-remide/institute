import { NavLink } from 'react-router-dom';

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
      { to: '/data/reports', label: 'Reports' },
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
  {
    label: 'DESIGN SYSTEM',
    items: [
      { to: '/ui/foundations', label: 'Foundations' },
      { to: '/ui/atoms', label: 'Components' },
      { to: '/ui/antons-ui', label: "Anton's UI" },
    ],
  },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && <div className="st-overlay" onClick={onClose} />}
      <aside className="portal-layout__sidebar" data-open={isOpen}>
        <nav className="st-sidebar-nav" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `st-nav-item ${isActive ? 'is-active' : ''}`
            }
          >
            <span className="st-nav-item__label">Home</span>
          </NavLink>

          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="st-sidebar-nav__section">
              <h3 className="st-sidebar-nav__title">{group.label}</h3>
              <ul className="st-sidebar-nav__list">
                {group.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `st-sidebar-nav__link ${isActive ? 'is-active' : ''}`
                      }
                    >
                      {item.label}
                      {item.badge && (
                        <span className="st-sidebar-nav__badge">{item.badge}</span>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="portal-sidebar__footer">
          <a
            href="https://remide.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="portal-sidebar__external"
          >
            remide.xyz →
          </a>
        </div>
      </aside>
    </>
  );
}
