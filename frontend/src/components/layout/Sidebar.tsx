import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wand2, History, Star, User, Sparkles, HelpCircle } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/generate', label: 'Campaign Generator', icon: Wand2, badge: 'AI' },
    { to: '/history', label: 'Campaign History', icon: History },
    { to: '/favorites', label: 'Favorites', icon: Star },
    { to: '/profile', label: 'User Profile', icon: User },
  ];

  return (
    <aside className="w-64 shrink-0 hidden lg:block border-r border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md min-h-[calc(100vh-4rem)] p-4">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
            Main Menu
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`
                  }
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-extrabold uppercase bg-accent-purple text-white rounded-md">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Pro Banner Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-brand-900/90 via-slate-900 to-indigo-950 text-white border border-brand-500/30 relative overflow-hidden shadow-glow">
          <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-brand-500/20 blur-xl"></div>
          <div className="flex items-center gap-2 text-brand-300 font-bold text-xs uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-accent-pink" />
            <span>Unlimited SaaS AI</span>
          </div>
          <h4 className="font-bold text-sm leading-snug mb-1">Production Ready</h4>
          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
            Generate omni-channel campaigns in under 20 seconds.
          </p>
          <a
            href="#templates"
            className="block text-center py-2 px-3 text-xs font-semibold bg-white/10 hover:bg-white/20 rounded-xl border border-white/10 backdrop-blur-md transition-colors"
          >
            Explore Templates
          </a>
        </div>
      </div>
    </aside>
  );
};
