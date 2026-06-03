import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { 
  LayoutDashboard, 
  Map, 
  Users, 
  IndianRupee, 
  FileText, 
  LogOut, 
  Menu, 
  X, 
  UserCircle 
} from 'lucide-react';

export default function DashboardLayout() {
  const { currentUser, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully', 'success');
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'Routes', path: '/dashboard/routes', icon: Map, end: false },
    { name: 'Clients', path: '/dashboard/clients', icon: Users, end: false },
    { name: 'Collections', path: '/dashboard/collections', icon: IndianRupee, end: false },
    { name: 'Reports', path: '/dashboard/reports', icon: FileText, end: false }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm print:hidden">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg lg:hidden"
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-emerald-500 rounded-xl shadow-md shadow-blue-100 text-white">
              <IndianRupee className="w-5 h-5" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              MicroFinance Manager
            </span>
          </div>
        </div>

        {/* User profile & logout */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-full">
            <UserCircle className="w-5 h-5 text-blue-600" />
            <div className="text-left">
              <p className="text-xs text-slate-400 font-semibold leading-none">Welcome</p>
              <p className="text-sm font-bold text-slate-700 leading-tight">
                {currentUser?.username || 'User'}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 px-3.5 py-2 rounded-xl transition-all font-semibold text-sm cursor-pointer border border-transparent hover:border-rose-100"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 relative">
        {/* Left Sidebar - Drawer on Mobile, Static on Desktop */}
        <aside 
          className={`fixed inset-y-0 left-0 top-[60px] z-30 w-64 bg-white border-r border-slate-200 transform lg:transform-none lg:translate-x-0 transition-transform duration-300 ease-in-out lg:static print:hidden ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <nav className="p-4 flex flex-col gap-1 h-full">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  onClick={() => setIsSidebarOpen(false)}
                  className={({ isActive }) => 
                    `flex items-center gap-3 px-4 py-3.5 rounded-xl font-semibold text-sm transition-all ${
                      isActive 
                        ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-50/50' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`
                  }
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-20 lg:hidden"
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-full overflow-x-hidden min-h-[calc(100vh-60px)]">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
