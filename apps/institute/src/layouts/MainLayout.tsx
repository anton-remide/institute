import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import Breadcrumbs from './Breadcrumbs';

// TODO(@remide/ui): Replace layout primitives with @remide/ui components when available

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="inst-layout" data-sidebar={sidebarOpen ? 'open' : 'closed'}>
      <TopHeader onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="inst-layout__columns">
        <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
        <div className="inst-layout__main">
          <div className="inst-layout__shell">
            <Breadcrumbs />
            <main className="inst-layout__content">
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
