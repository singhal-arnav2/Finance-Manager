import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, Target, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

interface DashboardProps {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
  accountsTotal: number;
  goalsProgress: number;
}

export function Dashboard({ totalIncome, totalExpense, netBalance, accountsTotal, goalsProgress }: DashboardProps) {
  const monthlyData = [
    { month: 'Jan', income: 4500, expense: 3200 },
    { month: 'Feb', income: 5200, expense: 3800 },
    { month: 'Mar', income: 4800, expense: 3500 },
    { month: 'Apr', income: 5500, expense: 4200 },
    { month: 'May', income: 5800, expense: 4500 },
    { month: 'Jun', income: 6200, expense: 4100 },
  ];

  const categorySpending = [
    { name: 'Food & Dining', value: 1200, color: '#14b8a6' },
    { name: 'Transportation', value: 800, color: '#0ea5e9' },
    { name: 'Shopping', value: 950, color: '#8b5cf6' },
    { name: 'Entertainment', value: 600, color: '#ec4899' },
    { name: 'Bills & Utilities', value: 750, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your finances.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Total Income</CardDescription>
            <ArrowUpRight className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-green-600">${totalIncome.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">+12.5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Total Expenses</CardDescription>
            <ArrowDownRight className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-red-600">${totalExpense.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">+8.2% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Net Balance</CardDescription>
            <DollarSign className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-teal-600">${netBalance.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Total across all accounts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardDescription>Goals Progress</CardDescription>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-blue-600">{goalsProgress}%</div>
            <p className="text-xs text-gray-600 mt-1">Average across all goals</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Income vs Expenses</CardTitle>
            <CardDescription>Last 6 months comparison</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="income" fill="#14b8a6" name="Income" />
                <Bar dataKey="expense" fill="#ef4444" name="Expense" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Spending by Category</CardTitle>
            <CardDescription>Current month breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categorySpending}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categorySpending.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest financial activity</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'Grocery Store', amount: -85.50, date: '2025-10-15', category: 'Food & Dining' },
              { name: 'Salary Deposit', amount: 3500, date: '2025-10-15', category: 'Income' },
              { name: 'Electric Bill', amount: -120, date: '2025-10-14', category: 'Bills & Utilities' },
              { name: 'Coffee Shop', amount: -12.50, date: '2025-10-14', category: 'Food & Dining' },
              { name: 'Online Shopping', amount: -245, date: '2025-10-13', category: 'Shopping' },
            ].map((transaction, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b last:border-0">
                <div>
                  <p className="text-gray-900">{transaction.name}</p>
                  <p className="text-sm text-gray-600">{transaction.category} • {transaction.date}</p>
                </div>
                <div className={transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
