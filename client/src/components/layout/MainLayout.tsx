import { ReactNode, useState } from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import {
  LayoutDashboard,
  Wallet,
  CreditCard,
  ArrowLeftRight,
  FolderTree,
  PiggyBank,
  Target,
  TrendingUp,
  Users,
  FileText,
  Bell,
  Settings,
  Menu,
  Moon,
  Sun,
  LogOut,
  ChevronLeft,
  Repeat,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';

export type Page =
  | 'dashboard'
  | 'accounts'
  | 'payment-methods'
  | 'categories'
  | 'transactions'
  | 'budgets'
  | 'recurring'
  | 'goals'
  | 'investments'
  | 'clients'
  | 'invoices'
  | 'notifications'
  | 'settings';

interface MainLayoutProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
  profileName: string;
  profileType: 'personal' | 'business';
  notificationCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLogout: () => void;
  onBackToProfiles: () => void;
}

export function MainLayout({
  currentPage,
  onNavigate,
  children,
  profileName,
  profileType,
  notificationCount,
  darkMode,
  onToggleDarkMode,
  onLogout,
  onBackToProfiles,
}: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'accounts' as Page, label: 'Accounts', icon: Wallet },
    { id: 'payment-methods' as Page, label: 'Payment Methods', icon: CreditCard },
    { id: 'categories' as Page, label: 'Categories', icon: FolderTree },
    { id: 'transactions' as Page, label: 'Transactions', icon: ArrowLeftRight },
    { id: 'budgets' as Page, label: 'Budgets', icon: PiggyBank },
    { id: 'recurring' as Page, label: 'Recurring', icon: Repeat },
    { id: 'goals' as Page, label: 'Goals', icon: Target },
    { id: 'investments' as Page, label: 'Investments', icon: TrendingUp },
  ];

  if (profileType === 'business') {
    navItems.push(
      { id: 'clients' as Page, label: 'Clients', icon: Users },
      { id: 'invoices' as Page, label: 'Invoices', icon: FileText }
    );
  }

  navItems.push(
    { id: 'notifications' as Page, label: 'Notifications', icon: Bell },
    { id: 'settings' as Page, label: 'Settings', icon: Settings }
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
      >
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          {sidebarOpen && <span className="text-teal-600">FinanceApp</span>}
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto"
          >
            {sidebarOpen ? <ChevronLeft className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-teal-100 text-teal-700'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
                {item.id === 'notifications' && notificationCount > 0 && sidebarOpen && (
                  <Badge className="ml-auto bg-red-500">{notificationCount}</Badge>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <Button
            onClick={onBackToProfiles}
            variant="outline"
            className="w-full"
            size={sidebarOpen ? 'default' : 'icon'}
          >
            <LogOut className="h-5 w-5" />
            {sidebarOpen && <span className="ml-2">Switch Profile</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900">{profileName}</h2>
            <p className="text-sm text-gray-600 capitalize">{profileType} Profile</p>
          </div>

          <div className="flex items-center gap-4">
            <Button
              size="icon"
              variant="ghost"
              onClick={onToggleDarkMode}
              className="relative"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={() => onNavigate('notifications')}
              className="relative"
            >
              <Bell className="h-5 w-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notificationCount}
                </span>
              )}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-teal-600 text-white">
                      {profileName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>{profileName}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onNavigate('settings')}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onBackToProfiles}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Switch Profile
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
