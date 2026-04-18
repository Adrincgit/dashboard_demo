import { useEffect, useState, type ReactNode } from 'react';
import {
  Activity,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CircleDollarSign,
  LayoutDashboard,
  LogOut,
  MonitorPlay,
  Menu,
  Megaphone,
  Moon,
  Map,
  Search,
  ShoppingCart,
  Sun,
  X,
} from 'lucide-react';
import { dashboardModules, type DashboardModuleKey } from '@/data/dashboard/dashboardSuite';

interface DashboardShellProps {
  currentDashboard: DashboardModuleKey;
  children: ReactNode;
}

type ThemeMode = 'light' | 'dark';

const moduleIcons = {
  'executive-overview': LayoutDashboard,
  'sales-analytics': BriefcaseBusiness,
  'marketing-analytics': Megaphone,
  'financial-insights': CircleDollarSign,
  'inventory-metrics': ShoppingCart,
  'content-performance': MonitorPlay,
  'operations-metrics': Activity,
  'territorial-intelligence': Map,
};

export default function DashboardShell({
  currentDashboard,
  children,
}: DashboardShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document === 'undefined') {
      return 'light';
    }

    return document.documentElement.getAttribute('data-dashboard-theme') === 'dark'
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const storedTheme = window.localStorage.getItem('dashboard-theme');
    const nextTheme: ThemeMode = storedTheme === 'dark' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-dashboard-theme', nextTheme);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    document.documentElement.setAttribute('data-dashboard-theme', theme);
    window.localStorage.setItem('dashboard-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  const renderSidebarContent = () => (
    <>
      <div className="border-b border-[var(--dashboard-border)] px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(47,107,255,0.08)] text-[var(--dashboard-accent)]">
            <LayoutDashboard size={22} />
          </div>
          <div>
            <h1 className="text-sm font-semibold uppercase tracking-[0.06em]">Suite de Dashboards</h1>
            <p className="text-xs text-[var(--dashboard-text-soft)]">Portfolio suite by Adrinc</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        {dashboardModules.map((group) => (
          <section key={group.group} className="mb-8">
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--dashboard-text-muted)]">
              {group.group}
            </p>
            <div className="space-y-2">
              {group.items.map((item) => {
                const Icon = moduleIcons[item.key] ?? LayoutDashboard;
                const isActive = item.key === currentDashboard;

                return (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block w-full rounded-2xl border px-3 py-3 text-left transition ${
                      isActive
                        ? 'border-[var(--dashboard-border-strong)] bg-[rgba(47,107,255,0.08)] shadow-[0_10px_24px_rgba(47,107,255,0.08)]'
                        : 'border-transparent bg-transparent hover:border-[var(--dashboard-border)] hover:bg-[var(--dashboard-surface-soft)]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl ${
                          isActive
                            ? 'bg-[rgba(47,107,255,0.12)] text-[var(--dashboard-accent)]'
                            : 'bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)]'
                        }`}
                      >
                        <Icon size={18} />
                      </span>
                      <span className="block min-w-0">
                        <span className="block text-sm font-semibold text-[var(--dashboard-text)]">
                          {item.label}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-[var(--dashboard-text-soft)]">
                          {item.description}
                        </span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="border-t border-[var(--dashboard-border)] px-4 py-4">
        <a
          href="/"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ef4444] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(239,68,68,0.2)]"
        >
          <LogOut size={16} />
          Salir de la demo
        </a>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-transparent text-[var(--dashboard-text)]">
      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-40 bg-[rgba(15,23,42,0.32)] backdrop-blur-[2px] lg:hidden">
          <button
            type="button"
            aria-label="Cerrar menu"
            className="absolute inset-0 h-full w-full cursor-default"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[296px] max-w-[88vw] flex-col border-r border-[var(--dashboard-border)] bg-[var(--dashboard-surface)] shadow-[18px_0_40px_rgba(15,23,42,0.16)]">
            <div className="flex items-center justify-between border-b border-[var(--dashboard-border)] px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-[var(--dashboard-text)]">Suite de Dashboards</p>
                <p className="text-xs text-[var(--dashboard-text-soft)]">Cambiar dashboard</p>
              </div>
              <button
                type="button"
                aria-label="Cerrar menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)]"
              >
                <X size={18} />
              </button>
            </div>
            {renderSidebarContent()}
          </div>
        </div>
      ) : null}

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[224px] border-r border-[var(--dashboard-border)] bg-[var(--dashboard-surface)] shadow-[6px_0_22px_rgba(15,23,42,0.05)] lg:flex lg:flex-col">
        {renderSidebarContent()}
      </aside>

      <div className="lg:pl-[224px]">
        <header className="sticky top-0 z-20 border-b border-[var(--dashboard-border)] bg-[color:var(--dashboard-surface)]/90 backdrop-blur-xl">
          <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8 xl:px-10">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Abrir menu"
                onClick={() => setIsMobileMenuOpen(true)}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)] lg:hidden"
              >
                <Menu size={18} />
              </button>
              <div className="rounded-xl bg-[rgba(47,107,255,0.08)] p-2 text-[var(--dashboard-accent)]">
                <LayoutDashboard size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--dashboard-text)]">Dashboard</p>
                <p className="text-xs text-[var(--dashboard-text-soft)]">Suite de dashboards enterprise</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)] md:flex"
              >
                <Search size={16} />
              </button>
              <button
                type="button"
                aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
                onClick={toggleTheme}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)] transition hover:border-[var(--dashboard-border-strong)] hover:text-[var(--dashboard-accent)]"
              >
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              </button>
              <div className="hidden items-center gap-2 rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] px-3 py-2 text-sm text-[var(--dashboard-text-soft)] md:flex">
                <CalendarDays size={16} />
                17 abril 2026
              </div>
              <button
                type="button"
                className="hidden h-10 w-10 items-center justify-center rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] text-[var(--dashboard-text-soft)] md:flex"
              >
                <Bell size={16} />
              </button>
              <div className="flex items-center gap-3 rounded-2xl border border-[var(--dashboard-border)] bg-[var(--dashboard-surface-soft)] px-3 py-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--dashboard-accent)] text-sm font-semibold text-white">
                  AD
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-[var(--dashboard-text)]">Admin Demo</p>
                  <p className="text-xs text-[var(--dashboard-text-soft)]">Administrador</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-5 md:px-6 lg:px-8 xl:px-10 2xl:px-12">{children}</main>
      </div>
    </div>
  );
}
