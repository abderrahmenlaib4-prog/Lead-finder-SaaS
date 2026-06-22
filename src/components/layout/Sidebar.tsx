import { Link, useLocation } from 'react-router-dom';
import { 
  Building2, 
  LayoutDashboard, 
  Search, 
  UsersRound, 
  BarChart3, 
  Download, 
  Settings, 
  CreditCard,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const navigation = [
  { name: 'Dashboard', href: '/app/dashboard', icon: LayoutDashboard },
  { name: 'Search Leads', href: '/app/search', icon: Search },
  { name: 'My Leads', href: '/app/leads', icon: UsersRound },
  { name: 'Analytics', href: '/app/analytics', icon: BarChart3 },
  { name: 'Exports', href: '/app/exports', icon: Download },
  { name: 'Settings', href: '/app/settings', icon: Settings },
  { name: 'Billing', href: '/app/billing', icon: CreditCard },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex h-full w-64 flex-col bg-slate-50 border-r border-slate-200">
      <div className="flex h-16 items-center px-6 border-b border-slate-200 bg-white">
        <Link to="/app/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-900">LeadFinder</span>
        </Link>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-white text-primary-700 shadow-sm border border-slate-200" 
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-primary-600" : "text-slate-400")} />
                {item.name}
              </Link>
            )
          })}
        </div>
      </div>

      <div className="p-4 border-t border-slate-200 bg-white flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600 shrink-0">
            AL
          </div>
          <div className="flex flex-col flex-1 overflow-hidden">
            <span className="text-sm font-medium text-slate-900 truncate">Alex Leadman</span>
            <span className="text-xs text-slate-500 truncate">Pro Plan</span>
          </div>
        </div>
        <Link 
          to="/login"
          className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors px-1"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </Link>
      </div>
    </div>
  );
}
