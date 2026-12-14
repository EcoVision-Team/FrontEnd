import * as React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
  BarChart3,
  Bell,
  ChevronDown,
  Droplets,
  FileSpreadsheet,
  Languages,
  LayoutGrid,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  X,
  Zap,
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/shared/hooks/useAuthStore';
import { usePreferencesStore } from '@/shared/hooks/usePreferencesStore';
import { cn } from '@/shared/lib/utils';

interface NavItem {
  to: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
  end?: boolean;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, clearSession } = useAuthStore();
  const { theme, toggleTheme, locale, toggleLocale, waterModuleEnabled } =
    usePreferencesStore();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  const primaryNav: NavItem[] = [
    { to: '/', labelKey: 'nav.dashboard', icon: LayoutGrid, end: true },
    { to: '/electricity', labelKey: 'nav.electricity', icon: Zap },
    ...(waterModuleEnabled
      ? [{ to: '/water', labelKey: 'nav.water', icon: Droplets }]
      : []),
    { to: '/analytics', labelKey: 'nav.analytics', icon: BarChart3 },
  ];

  const secondaryNav: NavItem[] = [
    { to: '/emission-factors', labelKey: 'nav.emissionFactors', icon: SlidersHorizontal },
    { to: '/reports', labelKey: 'nav.reports', icon: FileSpreadsheet },
    { to: '/settings', labelKey: 'nav.settings', icon: Settings },
  ];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    if (q.includes('elec') || q.includes('meter') || q.includes('bill')) navigate('/electricity');
    else if (q.includes('water')) navigate('/water');
    else if (q.includes('analy') || q.includes('scope') || q.includes('eui')) navigate('/analytics');
    else if (q.includes('factor')) navigate('/emission-factors');
    else if (q.includes('report') || q.includes('csv')) navigate('/reports');
    else if (q.includes('set') || q.includes('theme')) navigate('/settings');
    else navigate('/');
    setSearchQuery('');
  }

  function handleLogout() {
    clearSession(null);
    navigate('/login');
  }

  const renderNavLinks = (onItemClick?: () => void) => (
    <nav className="flex flex-col gap-3 px-2 py-5" aria-label="Primary navigation">
      {primaryNav.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onItemClick}
            className={({ isActive }) =>
              cn(
                'relative flex h-11 items-center gap-3 rounded-card px-3 text-sm transition-colors',
                isActive
                  ? 'bg-surface-selected font-medium text-action-primary'
                  : 'text-content-secondary hover:bg-surface-raised hover:text-content-primary',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive ? (
                  <span
                    className="absolute start-0 top-2 h-7 w-[3px] rounded-sm bg-action-primary"
                    aria-hidden="true"
                  />
                ) : null}
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>{t(item.labelKey)}</span>
              </>
            )}
          </NavLink>
        );
      })}

      <div className="my-1 h-px w-full bg-border-subtle" />

      {secondaryNav.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onItemClick}
            className={({ isActive }) =>
              cn(
                'relative flex h-11 items-center gap-3 rounded-card px-3 text-sm transition-colors',
                isActive
                  ? 'bg-surface-selected font-medium text-action-primary'
                  : 'text-content-secondary hover:bg-surface-raised hover:text-content-primary',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive ? (
                  <span
                    className="absolute start-0 top-2 h-7 w-[3px] rounded-sm bg-action-primary"
                    aria-hidden="true"
                  />
                ) : null}
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>{t(item.labelKey)}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="ecovision-shell-bg flex min-h-screen flex-col text-content-primary">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 flex min-h-[72px] items-center justify-between border-b border-[var(--border-topbar)] bg-surface-sidebar/80 px-4 py-3 backdrop-blur-md lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-card border border-border bg-surface-raised text-content-primary lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <NavLink to="/" className="flex items-center gap-2.5">
            <img
              src="/assets/ecovision-logo.png"
              alt="EcoVision logo"
              className="h-[46px] w-[48px] object-contain"
            />
          </NavLink>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <form onSubmit={handleSearchSubmit} className="hidden sm:block">
            <div className="relative flex h-11 w-[220px] items-center md:w-[256px]">
              <Search
                className="pointer-events-none absolute start-3.5 h-4 w-4 text-content-secondary"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('common.searchPlaceholder')}
                aria-label={t('common.searchPlaceholder')}
                className="h-full w-full rounded-card border border-border bg-surface-card ps-10 pe-3 text-sm text-content-primary placeholder:text-content-secondary focus:border-action-focus focus:outline-none"
              />
            </div>
          </form>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-card border border-border bg-surface-card text-content-primary transition-colors hover:bg-surface-raised"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? t('common.lightTheme') : t('common.darkTheme')}
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px] text-data-electricity" />
            ) : (
              <Moon className="h-[18px] w-[18px] text-content-primary" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="flex h-11 items-center gap-1.5 rounded-card border border-border bg-surface-card px-3 text-xs font-semibold text-content-primary transition-colors hover:bg-surface-raised"
            aria-label="Toggle language"
          >
            <Languages className="h-4 w-4 text-action-primary" aria-hidden="true" />
            <span>{locale === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/analytics')}
            className="relative flex h-11 w-11 items-center justify-center rounded-card border border-action-primary/60 bg-surface-card text-content-primary transition-colors hover:bg-surface-raised"
            aria-label="Notifications"
          >
            <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
            <span
              className="absolute end-2 top-2 h-2 w-2 rounded-full bg-action-primary"
              aria-hidden="true"
            />
          </button>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                className="flex h-11 items-center gap-2 rounded-card border border-action-primary/60 bg-surface-card px-2 py-1.5 transition-colors hover:bg-surface-raised"
                aria-label="Account menu"
              >
                <div className="relative h-8 w-8">
                  <img
                    src="/assets/ecovision-logo.png"
                    alt=""
                    className="h-full w-full rounded-md object-contain"
                  />
                  <span
                    className="absolute -bottom-0.5 -end-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface-card bg-action-primary"
                    aria-hidden="true"
                  />
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-content-secondary" aria-hidden="true" />
              </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-50 min-w-[220px] rounded-card border border-border bg-surface-card p-2 shadow-xl"
              >
                <div className="border-b border-border-subtle px-3 py-2">
                  <p className="text-sm font-medium text-content-primary">
                    {user?.fullName ?? 'Campus Admin'}
                  </p>
                  <p className="text-xs text-content-secondary">
                    {user?.email ?? 'admin@greenfield.edu'}
                  </p>
                </div>
                <DropdownMenu.Item
                  onSelect={() => navigate('/settings')}
                  className="mt-1 flex cursor-pointer items-center gap-2 rounded-control px-3 py-2 text-sm text-content-primary outline-none hover:bg-surface-raised"
                >
                  <Settings className="h-4 w-4 text-content-secondary" />
                  <span>{t('nav.settings')}</span>
                </DropdownMenu.Item>
                <DropdownMenu.Item
                  onSelect={handleLogout}
                  className="flex cursor-pointer items-center gap-2 rounded-control px-3 py-2 text-sm text-status-error outline-none hover:bg-surface-raised"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t('common.logout')}</span>
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className="relative hidden w-[220px] shrink-0 overflow-hidden border-e border-border-subtle bg-surface-sidebar/70 lg:block">
          <img
            src="/assets/smoke-texture.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 dark:opacity-45"
          />
          <div className="relative z-10">{renderNavLinks()}</div>
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen ? (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div
              className="fixed inset-0 bg-black/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 h-full w-[240px] bg-surface-sidebar shadow-2xl">
              <img
                src="/assets/smoke-texture.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div className="relative z-10">
                {renderNavLinks(() => setMobileMenuOpen(false))}
              </div>
            </aside>
          </div>
        ) : null}

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1160px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
