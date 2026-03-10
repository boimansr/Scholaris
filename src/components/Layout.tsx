import React from 'react';
import { motion, useMotionValue, useTransform, useAnimation } from 'motion/react';
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  GraduationCap, 
  Bell, 
  User, 
  LogOut,
  Menu,
  X,
  ClipboardCheck,
  Clock,
  Stethoscope,
  RefreshCw
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useSettings } from '../contexts/SettingsContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'schedule', label: 'Schedule', icon: Calendar },
  { id: 'assignments', label: 'Assignments', icon: BookOpen },
  { id: 'quiz', label: 'Quiz/Exam', icon: ClipboardCheck },
  { id: 'grades', label: 'Grades', icon: GraduationCap },
  { id: 'requests', label: 'Sick Leave/Requests', icon: Stethoscope },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function Layout({ children, activeTab, setActiveTab, onLogout }: LayoutProps) {
  const { t } = useSettings();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const NAV_ITEMS = [
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'schedule', label: t('schedule'), icon: Calendar },
    { id: 'assignments', label: t('assignments'), icon: BookOpen },
    { id: 'quiz', label: t('quiz'), icon: ClipboardCheck },
    { id: 'grades', label: t('grades'), icon: GraduationCap },
    { id: 'requests', label: t('requests'), icon: Stethoscope },
    { id: 'profile', label: t('profile'), icon: User },
  ];
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const mainRef = React.useRef<HTMLDivElement>(null);
  const pullY = useMotionValue(0);
  const pullOpacity = useTransform(pullY, [0, 80], [0, 1]);
  const pullRotate = useTransform(pullY, [0, 100], [0, 360]);
  const controls = useAnimation();

  const startY = React.useRef(0);
  const pulling = React.useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (mainRef.current?.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
      pulling.current = true;
    } else {
      pulling.current = false;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!pulling.current || isRefreshing) return;
    
    const currentY = e.touches[0].clientY;
    const diff = currentY - startY.current;

    if (diff > 0) {
      // Pulling down
      pullY.set(diff * 0.4); // Resistance
      if (diff > 10) {
        if (e.cancelable) e.preventDefault();
      }
    } else {
      // Swiping up - let native scroll handle it
      pulling.current = false;
      pullY.set(0);
    }
  };

  const handleTouchEnd = async () => {
    if (!pulling.current || isRefreshing) return;
    pulling.current = false;

    if (pullY.get() > 60) {
      setIsRefreshing(true);
      await controls.start({ y: 60 });
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } else {
      controls.start({ y: 0 });
      pullY.set(0);
    }
  };

  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = currentTime.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8F9FA]">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 flex items-center justify-center">
            <img 
              src="/media/logo.png" 
              alt="Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="text-xl font-bold tracking-tight font-display">Scholaris</span>
        </div>

        <nav className="flex-1 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                activeTab === item.id 
                  ? "bg-indigo-50 text-indigo-600 font-semibold" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-colors",
                activeTab === item.id ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600"
              )} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200"
          >
            <LogOut size={20} />
            {t('logout')}
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-50">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 -ml-2 text-gray-600">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center">
            <img 
              src="/media/logo.png" 
              alt="Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-bold font-display text-sm">Scholaris</span>
        </div>

        <div className="text-right">
          <p className="text-[10px] font-bold text-indigo-600 leading-none">{formattedTime}</p>
          <p className="text-[8px] text-gray-400 font-medium uppercase tracking-tighter">{formattedDate}</p>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden fixed inset-0 top-16 bg-white z-40 p-6 flex flex-col"
        >
          <nav className="space-y-2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-4 rounded-xl",
                  activeTab === item.id ? "bg-indigo-50 text-indigo-600 font-bold" : "text-gray-600"
                )}
              >
                <item.icon size={22} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-100">
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-4 px-4 py-4 rounded-xl text-red-600 bg-red-50 font-bold"
            >
              <LogOut size={22} />
              {t('logout')}
            </button>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <main 
        ref={mainRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="flex-1 overflow-y-auto pt-20 md:pt-0 relative"
      >
        {/* Pull to Refresh Indicator */}
        <motion.div 
          style={{ 
            y: useTransform(pullY, [0, 150], [0, 100]), 
            opacity: pullOpacity 
          }}
          className="absolute top-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <motion.div 
            style={{ rotate: pullRotate }}
            className="bg-white p-3 rounded-full shadow-xl border border-gray-100 text-indigo-600 flex items-center justify-center"
          >
            <RefreshCw size={20} className={isRefreshing ? "animate-spin" : ""} />
          </motion.div>
        </motion.div>

        <motion.div
          animate={controls}
          style={{ y: pullY }}
          className="min-h-full"
        >
          <header className="hidden md:flex items-center justify-between px-10 py-6 bg-white/50 backdrop-blur-sm sticky top-0 z-10">
          <div>
            <h2 className="text-sm font-medium text-gray-400 uppercase tracking-widest">Welcome back,</h2>
            <h1 className="text-2xl font-bold text-gray-900 font-display">Alexander Pierce</h1>
          </div>
          
          <div className="flex items-center gap-6">
            {/* Clock Section - Moved to right */}
            <div className="hidden lg:flex items-center gap-3 pr-6 border-r border-gray-100">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-900">{formattedTime}</p>
                <p className="text-xs text-gray-400 font-medium">{formattedDate}</p>
              </div>
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                <Clock size={18} />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-2.5 rounded-full bg-white border border-gray-100 text-gray-500 hover:text-indigo-600 hover:border-indigo-100 transition-all relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">Alexander P.</p>
                  <p className="text-xs text-gray-400">12th Grade</p>
                </div>
                <img 
                  src="/media/avatar.jpg" 
                  alt="Profile" 
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          {children}
        </div>
        </motion.div>
      </main>
    </div>
  );
}
