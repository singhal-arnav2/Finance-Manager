import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Plus, DollarSign, CreditCard, Building, Smartphone, Edit, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'cash' | 'credit_card' | 'debit_card' | 'bank_transfer' | 'digital_wallet';
  details?: string;
}

interface PaymentMethodsProps {
  paymentMethods: PaymentMethod[];
  onAddPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  onEditPaymentMethod: (id: string, method: Omit<PaymentMethod, 'id'>) => void;
  onDeletePaymentMethod: (id: string) => void;
}

export function PaymentMethods({
  paymentMethods,
  onAddPaymentMethod,
  onEditPaymentMethod,
  onDeletePaymentMethod,
}: PaymentMethodsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMethod, setEditingMethod] = useState<PaymentMethod | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'cash' as PaymentMethod['type'],
    details: '',
  });

  const handleSubmit = () => {
    if (editingMethod) {
      onEditPaymentMethod(editingMethod.id, formData);
    } else {
      onAddPaymentMethod(formData);
    }
    setIsDialogOpen(false);
    setEditingMethod(null);
    setFormData({ name: '', type: 'cash', details: '' });
  };

  const openEditDialog = (method: PaymentMethod) => {
    setEditingMethod(method);
    setFormData({
      name: method.name,
      type: method.type,
      details: method.details || '',
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditingMethod(null);
    setFormData({ name: '', type: 'cash', details: '' });
    setIsDialogOpen(true);
  };

  const getMethodIcon = (type: PaymentMethod['type']) => {
    switch (type) {
      case 'cash':
        return <DollarSign className="h-5 w-5 text-teal-600" />;
      case 'credit_card':
      case 'debit_card':
        return <CreditCard className="h-5 w-5 text-teal-600" />;
      case 'bank_transfer':
        return <Building className="h-5 w-5 text-teal-600" />;
      case 'digital_wallet':
        return <Smartphone className="h-5 w-5 text-teal-600" />;
    }
  };

  const formatType = (type: PaymentMethod['type']) => {
    return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Payment Methods</h1>
          <p className="text-gray-600">Manage your payment options</p>
        </div>
        <Button onClick={openAddDialog} className="bg-teal-600 hover:bg-teal-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Payment Method
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paymentMethods.map((method) => (
          <Card key={method.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-100 rounded-lg">
                    {getMethodIcon(method.type)}
                  </div>
                  <div>
                    <CardTitle>{method.name}</CardTitle>
                    <CardDescription>{formatType(method.type)}</CardDescription>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEditDialog(method)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDeletePaymentMethod(method.id)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            {method.details && (
              <CardContent>
                <p className="text-sm text-gray-600">{method.details}</p>
              </CardContent>
            )}
          </Card>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingMethod ? 'Edit Payment Method' : 'Add Payment Method'}</DialogTitle>
            <DialogDescription>
              {editingMethod ? 'Update payment method details' : 'Add a new payment option'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Visa Card"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value as PaymentMethod['type'] })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="credit_card">Credit Card</SelectItem>
                  <SelectItem value="debit_card">Debit Card</SelectItem>
                  <SelectItem value="bank_transfer">Bank Transfer</SelectItem>
                  <SelectItem value="digital_wallet">Digital Wallet</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">Details (Optional)</Label>
              <Input
                id="details"
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                placeholder="e.g., **** 1234"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-teal-600 hover:bg-teal-700">
              {editingMethod ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
