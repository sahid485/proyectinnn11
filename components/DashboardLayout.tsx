import React, { useState } from 'react';
import { User, ViewState } from '../types';
import { 
  LayoutDashboard, 
  BarChart2, 
  MessageSquare, 
  Bell, 
  User as UserIcon, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Overview, Analytics, Messages, Notifications, Profile, SettingsView } from './DashboardViews';

interface DashboardLayoutProps {
  user: User;
  onLogout: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ user, onLogout, isDarkMode, toggleTheme }) => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: ViewState.HOME, icon: LayoutDashboard },
    { label: ViewState.ANALYTICS, icon: BarChart2 },
    { label: ViewState.MESSAGES, icon: MessageSquare },
    { label: ViewState.NOTIFICATIONS, icon: Bell },
    { label: ViewState.PROFILE, icon: UserIcon },
    { label: ViewState.SETTINGS, icon: Settings },
  ];

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return <Overview />;
      case ViewState.ANALYTICS:
        return <Analytics isDarkMode={isDarkMode} />;
      case ViewState.MESSAGES:
        return <Messages />;
      case ViewState.NOTIFICATIONS:
        return <Notifications />;
      case ViewState.PROFILE:
        return <Profile user={user} />;
      case ViewState.SETTINGS:
        return <SettingsView isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
      default:
        return <Overview />;
    }
  };

  const NavButton: React.FC<{ item: any, isMobile?: boolean }> = ({ item, isMobile = false }) => (
    <button
      onClick={() => {
        setCurrentView(item.label);
        if (isMobile) setIsMobileMenuOpen(false);
      }}
      className={`group flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
        currentView === item.label
          ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
          : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
      }`}
    >
      <item.icon className={`mr-3 h-5 w-5 ${currentView === item.label ? 'text-white' : 'text-slate-400 group-hover:text-primary-500 dark:text-slate-500 dark:group-hover:text-primary-400'}`} />
      {item.label}
    </button>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900">
      {/* Sidebar for Desktop */}
      <aside className="hidden w-72 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="flex h-20 items-center justify-center border-b border-slate-100 dark:border-slate-800 px-6">
          <div className="flex items-center gap-2 font-bold text-2xl text-slate-800 dark:text-white">
            <div className="h-8 w-8 rounded-lg bg-primary-600"></div>
            Lumina
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavButton key={item.label} item={item} />
            ))}
          </nav>
        </div>

        <div className="border-t border-slate-100 p-4 dark:border-slate-800">
          <button
            onClick={onLogout}
            className="flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-900/10"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Mobile Header & Sidebar Overlay */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/80 lg:hidden z-20">
          <div className="flex items-center gap-2 font-bold text-xl text-slate-800 dark:text-white">
            <div className="h-6 w-6 rounded-md bg-primary-600"></div>
            Lumina
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-500 hover:text-primary-600 dark:text-slate-400">
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </header>

        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm lg:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="absolute left-0 top-0 h-full w-3/4 max-w-sm bg-white p-4 shadow-2xl dark:bg-slate-900" onClick={e => e.stopPropagation()}>
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xl font-bold dark:text-white">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)}><X className="dark:text-white" /></button>
              </div>
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <NavButton key={item.label} item={item} isMobile />
                ))}
              </nav>
              <div className="mt-8 border-t border-slate-100 pt-4 dark:border-slate-800">
                 <button
                  onClick={onLogout}
                  className="flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10"
                >
                  <LogOut className="mr-3 h-5 w-5" />
                  Cerrar sesión
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="mx-auto max-w-6xl animate-in fade-in zoom-in-95 duration-500">
            <header className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{currentView}</h2>
                <p className="text-slate-500 dark:text-slate-400">
                  Bienvenido de nuevo, {user.name.split(' ')[0]}
                </p>
              </div>
              <div className="hidden items-center gap-4 sm:flex">
                 <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-md dark:border-slate-700">
                    <img src={user.avatar} alt="Avatar" className="h-full w-full object-cover" />
                 </div>
              </div>
            </header>
            
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;