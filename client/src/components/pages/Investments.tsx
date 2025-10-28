import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export interface Investment {
  id: string;
  name: string;
  type: 'stocks' | 'bonds' | 'crypto' | 'real_estate' | 'mutual_funds';
  totalValue: number;
  costBasis: number;
}

export interface InvestmentTransaction {
  id: string;
  investmentId: string;
  type: 'buy' | 'sell';
  quantity: number;
  pricePerUnit: number;
  date: string;
  fees: number;
}

interface InvestmentsProps {
  investments: Investment[];
  investmentTransactions: InvestmentTransaction[];
  onAddInvestment: (investment: Omit<Investment, 'id'>) => void;
  onAddTransaction: (transaction: Omit<InvestmentTransaction, 'id'>) => void;
  onDeleteInvestment: (id: string) => void;
}

export function Investments({
  investments,
  investmentTransactions,
  onAddInvestment,
  onAddTransaction,
  onDeleteInvestment,
}: InvestmentsProps) {
  const [isInvestmentDialogOpen, setIsInvestmentDialogOpen] = useState(false);
  const [isTransactionDialogOpen, setIsTransactionDialogOpen] = useState(false);
  const [investmentFormData, setInvestmentFormData] = useState({
    name: '',
    type: 'stocks' as Investment['type'],
    totalValue: 0,
    costBasis: 0,
  });
  const [transactionFormData, setTransactionFormData] = useState({
    investmentId: '',
    type: 'buy' as 'buy' | 'sell',
    quantity: 0,
    pricePerUnit: 0,
    date: new Date().toISOString().split('T')[0],
    fees: 0,
  });

  const handleInvestmentSubmit = () => {
    onAddInvestment(investmentFormData);
    setIsInvestmentDialogOpen(false);
    setInvestmentFormData({
      name: '',
      type: 'stocks',
      totalValue: 0,
      costBasis: 0,
    });
  };

  const handleTransactionSubmit = () => {
    onAddTransaction(transactionFormData);
    setIsTransactionDialogOpen(false);
    setTransactionFormData({
      investmentId: '',
      type: 'buy',
      quantity: 0,
      pricePerUnit: 0,
      date: new Date().toISOString().split('T')[0],
      fees: 0,
    });
  };

  const openInvestmentDialog = () => {
    setInvestmentFormData({
      name: '',
      type: 'stocks',
      totalValue: 0,
      costBasis: 0,
    });
    setIsInvestmentDialogOpen(true);
  };

  const openTransactionDialog = () => {
    setTransactionFormData({
      investmentId: investments[0]?.id || '',
      type: 'buy',
      quantity: 0,
      pricePerUnit: 0,
      date: new Date().toISOString().split('T')[0],
      fees: 0,
    });
    setIsTransactionDialogOpen(true);
  };

  const getInvestmentName = (id: string) => investments.find((i) => i.id === id)?.name || 'Unknown';

  const totalPortfolioValue = investments.reduce((sum, inv) => sum + inv.totalValue, 0);
  const totalCostBasis = investments.reduce((sum, inv) => sum + inv.costBasis, 0);
  const totalGainLoss = totalPortfolioValue - totalCostBasis;
  const totalGainLossPercent = totalCostBasis > 0 ? (totalGainLoss / totalCostBasis) * 100 : 0;

  const formatType = (type: string) => {
    return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Investments</h1>
          <p className="text-gray-600">Track your investment portfolio</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={openInvestmentDialog} variant="outline">
            <Plus className="h-4 w-4 mr-2" />
            Add Investment
          </Button>
          <Button onClick={openTransactionDialog} className="bg-teal-600 hover:bg-teal-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardDescription>Total Portfolio Value</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-teal-600">${totalPortfolioValue.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Total Cost Basis</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-gray-900">${totalCostBasis.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Total Gain/Loss</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}>
              <div className="flex items-center gap-2">
                {totalGainLoss >= 0 ? (
                  <TrendingUp className="h-5 w-5" />
                ) : (
                  <TrendingDown className="h-5 w-5" />
                )}
                <span>
                  {totalGainLoss >= 0 ? '+' : ''}${totalGainLoss.toLocaleString()} ({totalGainLossPercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="holdings">
        <TabsList>
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="holdings" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {investments.map((investment) => {
              const gainLoss = investment.totalValue - investment.costBasis;
              const gainLossPercent = investment.costBasis > 0 ? (gainLoss / investment.costBasis) * 100 : 0;
              return (
                <Card key={investment.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{investment.name}</CardTitle>
                        <CardDescription>{formatType(investment.type)}</CardDescription>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDeleteInvestment(investment.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Delete
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Current Value</span>
                      <span className="text-gray-900">${investment.totalValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Cost Basis</span>
                      <span className="text-gray-900">${investment.costBasis.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t">
                      <span className="text-sm text-gray-600">Gain/Loss</span>
                      <span className={gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}>
                        {gainLoss >= 0 ? '+' : ''}${gainLoss.toLocaleString()} ({gainLossPercent.toFixed(2)}%)
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardContent className="p-6">
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Investment</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Price per Unit</TableHead>
                      <TableHead>Fees</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {investmentTransactions
                      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                      .map((transaction) => {
                        const total = transaction.quantity * transaction.pricePerUnit + transaction.fees;
                        return (
                          <TableRow key={transaction.id}>
                            <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                            <TableCell>{getInvestmentName(transaction.investmentId)}</TableCell>
                            <TableCell>
                              <span className={`capitalize px-2 py-1 rounded-full text-xs ${
                                transaction.type === 'buy' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}>
                                {transaction.type}
                              </span>
                            </TableCell>
                            <TableCell>{transaction.quantity}</TableCell>
                            <TableCell>${transaction.pricePerUnit.toFixed(2)}</TableCell>
                            <TableCell>${transaction.fees.toFixed(2)}</TableCell>
                            <TableCell className="text-right">${total.toFixed(2)}</TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Dialog open={isInvestmentDialogOpen} onOpenChange={setIsInvestmentDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Investment</DialogTitle>
            <DialogDescription>Add a new investment to your portfolio</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Investment Name</Label>
              <Input
                id="name"
                value={investmentFormData.name}
                onChange={(e) => setInvestmentFormData({ ...investmentFormData, name: e.target.value })}
                placeholder="e.g., Apple Stock"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={investmentFormData.type} onValueChange={(value) => setInvestmentFormData({ ...investmentFormData, type: value as Investment['type'] })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stocks">Stocks</SelectItem>
                  <SelectItem value="bonds">Bonds</SelectItem>
                  <SelectItem value="crypto">Cryptocurrency</SelectItem>
                  <SelectItem value="real_estate">Real Estate</SelectItem>
                  <SelectItem value="mutual_funds">Mutual Funds</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="totalValue">Current Value</Label>
                <Input
                  id="totalValue"
                  type="number"
                  value={investmentFormData.totalValue}
                  onChange={(e) => setInvestmentFormData({ ...investmentFormData, totalValue: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="costBasis">Cost Basis</Label>
                <Input
                  id="costBasis"
                  type="number"
                  value={investmentFormData.costBasis}
                  onChange={(e) => setInvestmentFormData({ ...investmentFormData, costBasis: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsInvestmentDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleInvestmentSubmit} className="bg-teal-600 hover:bg-teal-700">
              Add Investment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isTransactionDialogOpen} onOpenChange={setIsTransactionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Investment Transaction</DialogTitle>
            <DialogDescription>Record a buy or sell transaction</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="investment">Investment</Label>
              <Select value={transactionFormData.investmentId} onValueChange={(value) => setTransactionFormData({ ...transactionFormData, investmentId: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {investments.map((investment) => (
                    <SelectItem key={investment.id} value={investment.id}>
                      {investment.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="transactionType">Type</Label>
              <Select value={transactionFormData.type} onValueChange={(value) => setTransactionFormData({ ...transactionFormData, type: value as 'buy' | 'sell' })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buy">Buy</SelectItem>
                  <SelectItem value="sell">Sell</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={transactionFormData.quantity}
                  onChange={(e) => setTransactionFormData({ ...transactionFormData, quantity: parseFloat(e.target.value) })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pricePerUnit">Price per Unit</Label>
                <Input
                  id="pricePerUnit"
                  type="number"
                  step="0.01"
                  value={transactionFormData.pricePerUnit}
                  onChange={(e) => setTransactionFormData({ ...transactionFormData, pricePerUnit: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={transactionFormData.date}
                  onChange={(e) => setTransactionFormData({ ...transactionFormData, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fees">Fees</Label>
                <Input
                  id="fees"
                  type="number"
                  step="0.01"
                  value={transactionFormData.fees}
                  onChange={(e) => setTransactionFormData({ ...transactionFormData, fees: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTransactionDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleTransactionSubmit} className="bg-teal-600 hover:bg-teal-700">
              Add Transaction
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
