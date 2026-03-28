import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import Breadcrumbs from './Breadcrumbs';

export default function PortalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="portal-layout">
      <TopHeader onMenuToggle={() => setSidebarOpen((o) => !o)} />
      <div className="portal-layout__columns">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="portal-layout__main">
          <div className="portal-layout__content">
            <Breadcrumbs />
            <main>
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
