import { useState } from 'react';
import { LoginPage } from './components/auth/LoginPage';
import { SignupPage } from './components/auth/SignupPage';
import { ProfileSelector, Profile } from './components/profile/ProfileSelector';
import { MainLayout, Page } from './components/layout/MainLayout';
import { Dashboard } from './components/pages/Dashboard';
import { Accounts, Account } from './components/pages/Accounts';
import { PaymentMethods, PaymentMethod } from './components/pages/PaymentMethods';
import { Categories, Category } from './components/pages/Categories';
import { Transactions, Transaction } from './components/pages/Transactions';
import { Budgets, Budget } from './components/pages/Budgets';
import { RecurringTransactions, RecurringTransaction } from './components/pages/RecurringTransactions';
import { Goals, Goal } from './components/pages/Goals';
import { Investments, Investment, InvestmentTransaction } from './components/pages/Investments';
import { Clients, Client } from './components/pages/Clients';
import { Invoices, Invoice } from './components/pages/Invoices';
import { Notifications, Notification } from './components/pages/Notifications';
import { Settings } from './components/pages/Settings';
import { AddProfileModal } from './components/modals/AddProfileModal';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import { profileAPI } from '../services/api';

type AppView = 'login' | 'signup' | 'profile-selector' | 'dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('login');
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [isAddProfileModalOpen, setIsAddProfileModalOpen] = useState(false);

  // User & Profile State
  const [profiles, setProfiles] = useState<Profile[]>([
    { profile_id: '1', profile_name: 'Personal', profile_type: 'personal', user_id: 1 },
    { profile_id: '2', profile_name: 'Business', profile_type: 'business', user_id: 1 },
  ]);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);

  // Financial Data State
  const [accounts, setAccounts] = useState<Account[]>([
    { id: '1', name: 'Main Checking', type: 'checking', balance: 5420.50, currency: 'USD' },
    { id: '2', name: 'Savings Account', type: 'savings', balance: 12350.00, currency: 'USD' },
    { id: '3', name: 'Credit Card', type: 'credit', balance: -1250.00, currency: 'USD' },
  ]);

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: '1', name: 'Cash', type: 'cash' },
    { id: '2', name: 'Visa Card', type: 'credit_card', details: '**** 1234' },
    { id: '3', name: 'Bank Account', type: 'bank_transfer', details: '**** 5678' },
  ]);

  const [categories, setCategories] = useState<Category[]>([
    { id: '1', name: 'Salary', type: 'income', color: '#10b981' },
    { id: '2', name: 'Freelance', type: 'income', color: '#3b82f6' },
    { id: '3', name: 'Food & Dining', type: 'expense', color: '#f59e0b' },
    { id: '4', name: 'Restaurants', type: 'expense', parentId: '3', color: '#f97316' },
    { id: '5', name: 'Transportation', type: 'expense', color: '#8b5cf6' },
    { id: '6', name: 'Shopping', type: 'expense', color: '#ec4899' },
    { id: '7', name: 'Bills & Utilities', type: 'expense', color: '#ef4444' },
  ]);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', accountId: '1', categoryId: '1', paymentMethodId: '3', type: 'income', amount: 3500, description: 'Monthly Salary', date: '2025-10-15' },
    { id: '2', accountId: '1', categoryId: '3', paymentMethodId: '1', type: 'expense', amount: 85.50, description: 'Grocery Shopping', date: '2025-10-15' },
    { id: '3', accountId: '3', categoryId: '7', paymentMethodId: '2', type: 'expense', amount: 120, description: 'Electric Bill', date: '2025-10-14' },
  ]);

  const [budgets, setBudgets] = useState<Budget[]>([
    { id: '1', categoryId: '3', month: 10, year: 2025, amount: 500, spent: 385 },
    { id: '2', categoryId: '5', month: 10, year: 2025, amount: 300, spent: 180 },
    { id: '3', categoryId: '6', month: 10, year: 2025, amount: 400, spent: 290 },
  ]);

  const [recurringTransactions, setRecurringTransactions] = useState<RecurringTransaction[]>([
    { id: '1', categoryId: '7', type: 'expense', amount: 1200, description: 'Monthly Rent', frequency: 'monthly', startDate: '2025-01-01', isActive: true },
    { id: '2', categoryId: '1', type: 'income', amount: 3500, description: 'Salary', frequency: 'monthly', startDate: '2025-01-01', isActive: true },
  ]);

  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', name: 'Emergency Fund', description: '6 months of expenses', targetAmount: 15000, currentAmount: 8500, deadline: '2025-12-31', color: '#14b8a6' },
    { id: '2', name: 'Vacation Fund', description: 'Trip to Europe', targetAmount: 5000, currentAmount: 2300, deadline: '2025-08-01', color: '#3b82f6' },
  ]);

  const [investments, setInvestments] = useState<Investment[]>([
    { id: '1', name: 'Tech Stocks Portfolio', type: 'stocks', totalValue: 25000, costBasis: 20000 },
    { id: '2', name: 'Index Funds', type: 'mutual_funds', totalValue: 15000, costBasis: 14000 },
  ]);

  const [investmentTransactions, setInvestmentTransactions] = useState<InvestmentTransaction[]>([
    { id: '1', investmentId: '1', type: 'buy', quantity: 50, pricePerUnit: 400, date: '2025-01-15', fees: 10 },
    { id: '2', investmentId: '2', type: 'buy', quantity: 100, pricePerUnit: 140, date: '2025-02-01', fees: 5 },
  ]);

  const [clients, setClients] = useState<Client[]>([
    { id: '1', name: 'John Smith', email: 'john@example.com', phone: '+1 (555) 123-4567', address: '123 Main St, New York, NY 10001', company: 'Tech Corp' },
    { id: '2', name: 'Jane Doe', email: 'jane@example.com', phone: '+1 (555) 987-6543', address: '456 Oak Ave, Los Angeles, CA 90001', company: 'Design Studio' },
  ]);

  const { signup } = useAuth();
  const { login } = useAuth();

  const [invoices, setInvoices] = useState<Invoice[]>([
    { 
      id: '1', 
      invoiceNumber: 'INV-0001', 
      clientId: '1', 
      issueDate: '2025-10-01', 
      dueDate: '2025-10-31', 
      amount: 2500, 
      status: 'paid',
      items: [{ description: 'Web Development Services', quantity: 1, rate: 2500 }]
    },
    { 
      id: '2', 
      invoiceNumber: 'INV-0002', 
      clientId: '2', 
      issueDate: '2025-10-10', 
      dueDate: '2025-11-10', 
      amount: 1500, 
      status: 'sent',
      items: [{ description: 'Design Consultation', quantity: 10, rate: 150 }]
    },
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', title: 'Budget Alert', message: 'You have spent 77% of your Food & Dining budget for this month.', timestamp: '2025-10-16T10:30:00', isRead: false, type: 'warning' },
    { id: '2', title: 'Payment Received', message: 'Invoice INV-0001 has been marked as paid.', timestamp: '2025-10-15T14:20:00', isRead: false, type: 'success' },
    { id: '3', title: 'Goal Progress', message: 'You are 57% towards your Emergency Fund goal!', timestamp: '2025-10-14T09:15:00', isRead: true, type: 'info' },
  ]);

  // Handlers
  const handleLogin = async (email: string, password: string) => {
    try {
      await login(email, password);
      setCurrentView('profile-selector');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  const handleSignup = async (name: string, email: string, password: string) => {
    try {
      await signup(name, email, password);
      setCurrentView('profile-selector'); // only after successful signup
    } catch (err) {
      console.error('Signup failed:', err);
    }
  };

  const handleSelectProfile = async (profileId: string) => {
    try {
      const profilesData = await profileAPI.getAll();
      const profile = profilesData.find((p: Profile) => p.profile_id === profileId);
      
      if (profile) {
        setSelectedProfile(profile);
        setProfiles(profilesData);
        localStorage.setItem('activeProfile', profileId);
        setCurrentView('dashboard');
        setCurrentPage('dashboard');
      }
    } catch (error: any) {
      console.error('Error selecting profile:', error);
      toast.error('Failed to load profile');
    }
  };

  const handleAddProfile = async () => {
      // Refresh profiles list after adding
      try {
        const profilesData = await profileAPI.getAll();
        setProfiles(profilesData);
      } catch (error) {
        console.error('Error refreshing profiles:', error);
      }
    };

  const handleDeleteProfile = async (profileId: string) => {
    // Note: You'll need to implement this endpoint in your backend
    // For now, just refresh the profiles
    try {
      const profilesData = await profileAPI.getAll();
      setProfiles(profilesData);
      
      if (selectedProfile?.profile_id === profileId) {
        setSelectedProfile(null);
        localStorage.removeItem('activeProfile');
      }
    } catch (error) {
      console.error('Error after deleting profile:', error);
    }
  };

  const handleLogout = () => {
    setCurrentView('login');
    setSelectedProfile(null);
  };

  const handleBackToProfiles = () => {
    setCurrentView('profile-selector');
    setSelectedProfile(null);
  };

  const handleUpdateProfileName = (name: string) => {
    if (selectedProfile) {
      const updatedProfile = { ...selectedProfile, name };
      setSelectedProfile(updatedProfile);
      setProfiles(profiles.map((p) => (p.profile_id === selectedProfile.profile_id ? updatedProfile : p)));
    }
  };

  // Account handlers
  const handleAddAccount = (account: Omit<Account, 'id'>) => {
    setAccounts([...accounts, { ...account, id: Date.now().toString() }]);
  };

  const handleEditAccount = (id: string, account: Omit<Account, 'id'>) => {
    setAccounts(accounts.map((a) => (a.id === id ? { ...account, id } : a)));
  };

  const handleDeleteAccount = (id: string) => {
    setAccounts(accounts.filter((a) => a.id !== id));
  };

  // Payment method handlers
  const handleAddPaymentMethod = (method: Omit<PaymentMethod, 'id'>) => {
    setPaymentMethods([...paymentMethods, { ...method, id: Date.now().toString() }]);
  };

  const handleEditPaymentMethod = (id: string, method: Omit<PaymentMethod, 'id'>) => {
    setPaymentMethods(paymentMethods.map((m) => (m.id === id ? { ...method, id } : m)));
  };

  const handleDeletePaymentMethod = (id: string) => {
    setPaymentMethods(paymentMethods.filter((m) => m.id !== id));
  };

  // Category handlers
  const handleAddCategory = (category: Omit<Category, 'id'>) => {
    setCategories([...categories, { ...category, id: Date.now().toString() }]);
  };

  const handleEditCategory = (id: string, category: Omit<Category, 'id'>) => {
    setCategories(categories.map((c) => (c.id === id ? { ...category, id } : c)));
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  // Transaction handlers
  const handleAddTransaction = (transaction: Omit<Transaction, 'id'>) => {
    setTransactions([...transactions, { ...transaction, id: Date.now().toString() }]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Budget handlers
  const handleAddBudget = (budget: Omit<Budget, 'id' | 'spent'>) => {
    setBudgets([...budgets, { ...budget, id: Date.now().toString(), spent: 0 }]);
  };

  const handleDeleteBudget = (id: string) => {
    setBudgets(budgets.filter((b) => b.id !== id));
  };

  // Recurring transaction handlers
  const handleAddRecurring = (transaction: Omit<RecurringTransaction, 'id'>) => {
    setRecurringTransactions([...recurringTransactions, { ...transaction, id: Date.now().toString() }]);
  };

  const handleToggleRecurringActive = (id: string) => {
    setRecurringTransactions(
      recurringTransactions.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r))
    );
  };

  const handleDeleteRecurring = (id: string) => {
    setRecurringTransactions(recurringTransactions.filter((r) => r.id !== id));
  };

  // Goal handlers
  const handleAddGoal = (goal: Omit<Goal, 'id'>) => {
    setGoals([...goals, { ...goal, id: Date.now().toString() }]);
  };

  const handleUpdateGoalProgress = (id: string, amount: number) => {
    setGoals(goals.map((g) => (g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g)));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  // Investment handlers
  const handleAddInvestment = (investment: Omit<Investment, 'id'>) => {
    setInvestments([...investments, { ...investment, id: Date.now().toString() }]);
  };

  const handleAddInvestmentTransaction = (transaction: Omit<InvestmentTransaction, 'id'>) => {
    setInvestmentTransactions([...investmentTransactions, { ...transaction, id: Date.now().toString() }]);
  };

  const handleDeleteInvestment = (id: string) => {
    setInvestments(investments.filter((i) => i.id !== id));
  };

  // Client handlers
  const handleAddClient = (client: Omit<Client, 'id'>) => {
    setClients([...clients, { ...client, id: Date.now().toString() }]);
  };

  const handleEditClient = (id: string, client: Omit<Client, 'id'>) => {
    setClients(clients.map((c) => (c.id === id ? { ...client, id } : c)));
  };

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter((c) => c.id !== id));
  };

  // Invoice handlers
  const handleAddInvoice = (invoice: Omit<Invoice, 'id'>) => {
    setInvoices([...invoices, { ...invoice, id: Date.now().toString() }]);
  };

  const handleUpdateInvoiceStatus = (id: string, status: Invoice['status']) => {
    setInvoices(invoices.map((i) => (i.id === id ? { ...i, status } : i)));
  };

  const handleDeleteInvoice = (id: string) => {
    setInvoices(invoices.filter((i) => i.id !== id));
  };

  // Notification handlers
  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  // Calculate dashboard stats
  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const netBalance = accounts.reduce((sum, a) => sum + a.balance, 0);
  const goalsProgress = goals.length > 0
    ? goals.reduce((sum, g) => sum + (g.currentAmount / g.targetAmount) * 100, 0) / goals.length
    : 0;

  const unreadNotifications = notifications.filter((n) => !n.isRead).length;

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            netBalance={netBalance}
            accountsTotal={netBalance}
            goalsProgress={goalsProgress}
          />
        );
      case 'accounts':
        return (
          <Accounts
            accounts={accounts}
            onAddAccount={handleAddAccount}
            onEditAccount={handleEditAccount}
            onDeleteAccount={handleDeleteAccount}
          />
        );
      case 'payment-methods':
        return (
          <PaymentMethods
            paymentMethods={paymentMethods}
            onAddPaymentMethod={handleAddPaymentMethod}
            onEditPaymentMethod={handleEditPaymentMethod}
            onDeletePaymentMethod={handleDeletePaymentMethod}
          />
        );
      case 'categories':
        return (
          <Categories
            categories={categories}
            onAddCategory={handleAddCategory}
            onEditCategory={handleEditCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        );
      case 'transactions':
        return (
          <Transactions
            transactions={transactions}
            accounts={accounts}
            categories={categories}
            paymentMethods={paymentMethods}
            onAddTransaction={handleAddTransaction}
            onDeleteTransaction={handleDeleteTransaction}
          />
        );
      case 'budgets':
        return (
          <Budgets
            budgets={budgets}
            categories={categories}
            onAddBudget={handleAddBudget}
            onDeleteBudget={handleDeleteBudget}
          />
        );
      case 'recurring':
        return (
          <RecurringTransactions
            recurringTransactions={recurringTransactions}
            categories={categories}
            onAddRecurring={handleAddRecurring}
            onToggleActive={handleToggleRecurringActive}
            onDeleteRecurring={handleDeleteRecurring}
          />
        );
      case 'goals':
        return (
          <Goals
            goals={goals}
            onAddGoal={handleAddGoal}
            onUpdateProgress={handleUpdateGoalProgress}
            onDeleteGoal={handleDeleteGoal}
          />
        );
      case 'investments':
        return (
          <Investments
            investments={investments}
            investmentTransactions={investmentTransactions}
            onAddInvestment={handleAddInvestment}
            onAddTransaction={handleAddInvestmentTransaction}
            onDeleteInvestment={handleDeleteInvestment}
          />
        );
      case 'clients':
        return (
          <Clients
            clients={clients}
            onAddClient={handleAddClient}
            onEditClient={handleEditClient}
            onDeleteClient={handleDeleteClient}
          />
        );
      case 'invoices':
        return (
          <Invoices
            invoices={invoices}
            clients={clients}
            onAddInvoice={handleAddInvoice}
            onUpdateStatus={handleUpdateInvoiceStatus}
            onDeleteInvoice={handleDeleteInvoice}
          />
        );
      case 'notifications':
        return (
          <Notifications
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDelete={handleDeleteNotification}
          />
        );
      case 'settings':
        return <Settings profileName={selectedProfile?.profile_name || ''} onUpdateProfile={handleUpdateProfileName} />;
      default:
        return <Dashboard totalIncome={totalIncome} totalExpense={totalExpense} netBalance={netBalance} accountsTotal={netBalance} goalsProgress={goalsProgress} />;
    }
  };

  // Render current view
  if (currentView === 'login') {
    return <LoginPage onLogin={handleLogin} onNavigateToSignup={() => setCurrentView('signup')} />;
  }

  if (currentView === 'signup') {
    return <SignupPage onSignup={handleSignup} onNavigateToLogin={() => setCurrentView('login')} />;
  }

  if (currentView === 'profile-selector') {
    return (
      <>
        <ProfileSelector
          profiles={profiles}
          onSelectProfile={handleSelectProfile}
          onAddProfile={() => setIsAddProfileModalOpen(true)}
          onDeleteProfile={handleDeleteProfile}
          onLogout={handleLogout}
        />
        <AddProfileModal
          isOpen={isAddProfileModalOpen}
          onClose={() => setIsAddProfileModalOpen(false)}
          onAdd={handleAddProfile}
        />
      </>
    );
  }

  if (currentView === 'dashboard' && selectedProfile) {
    return (
      <>
        <MainLayout
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          profileName={selectedProfile.profile_name}
          profileType={selectedProfile.profile_type}
          notificationCount={unreadNotifications}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          onLogout={handleLogout}
          onBackToProfiles={handleBackToProfiles}
        >
          {renderPage()}
        </MainLayout>
        <Toaster />
      </>
    );
  }

  return null;
}
