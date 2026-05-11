import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import TopNav from './TopNav';
import AuroraBg from '@/components/ui/AuroraBg';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen text-text">
      <AuroraBg variant="subtle" />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0">
          {/* mobile top header */}
          <div className="md:hidden"><MobileNav /></div>
          {/* desktop top nav */}
          <div className="hidden md:block"><TopNav /></div>

          <div className="px-5 md:px-10 pt-2 pb-12 max-w-[1400px] mx-auto animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
