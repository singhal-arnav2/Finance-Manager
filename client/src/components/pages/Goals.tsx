import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Plus, Target } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Textarea } from '../ui/textarea';

export interface Goal {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  color: string;
}

interface GoalsProps {
  goals: Goal[];
  onAddGoal: (goal: Omit<Goal, 'id'>) => void;
  onUpdateProgress: (id: string, amount: number) => void;
  onDeleteGoal: (id: string) => void;
}

export function Goals({ goals, onAddGoal, onUpdateProgress, onDeleteGoal }: GoalsProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [updateAmount, setUpdateAmount] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetAmount: 0,
    currentAmount: 0,
    deadline: '',
    color: '#14b8a6',
  });

  const handleSubmit = () => {
    onAddGoal(formData);
    setIsDialogOpen(false);
    setFormData({
      name: '',
      description: '',
      targetAmount: 0,
      currentAmount: 0,
      deadline: '',
      color: '#14b8a6',
    });
  };

  const handleUpdateProgress = () => {
    if (selectedGoal) {
      onUpdateProgress(selectedGoal.id, updateAmount);
      setIsUpdateDialogOpen(false);
      setSelectedGoal(null);
      setUpdateAmount(0);
    }
  };

  const openAddDialog = () => {
    setFormData({
      name: '',
      description: '',
      targetAmount: 0,
      currentAmount: 0,
      deadline: '',
      color: '#14b8a6',
    });
    setIsDialogOpen(true);
  };

  const openUpdateDialog = (goal: Goal) => {
    setSelectedGoal(goal);
    setUpdateAmount(0);
    setIsUpdateDialogOpen(true);
  };

  const averageProgress = goals.length > 0
    ? goals.reduce((sum, goal) => sum + (goal.currentAmount / goal.targetAmount) * 100, 0) / goals.length
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 mb-2">Financial Goals</h1>
          <p className="text-gray-600">Track your savings and financial objectives</p>
        </div>
        <Button onClick={openAddDialog} className="bg-teal-600 hover:bg-teal-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Goal
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
          <CardDescription>Average progress across all goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{averageProgress.toFixed(1)}%</span>
            </div>
            <Progress value={averageProgress} />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const percentage = (goal.currentAmount / goal.targetAmount) * 100;
          const daysRemaining = Math.ceil(
            (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
          );
          const isOverdue = daysRemaining < 0;
          const isComplete = goal.currentAmount >= goal.targetAmount;

          return (
            <Card key={goal.id} className="relative overflow-hidden">
              <div
                className="absolute top-0 left-0 w-1 h-full"
                style={{ backgroundColor: goal.color }}
              />
              <CardHeader className="pl-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-teal-100 rounded-lg">
                      <Target className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <CardTitle>{goal.name}</CardTitle>
                      <CardDescription>{goal.description}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pl-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Progress</span>
                    <span className={isComplete ? 'text-green-600' : 'text-gray-900'}>
                      ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                    </span>
                  </div>
                  <Progress value={Math.min(percentage, 100)} />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{percentage.toFixed(1)}% complete</span>
                    {!isComplete && (
                      <span>${(goal.targetAmount - goal.currentAmount).toLocaleString()} remaining</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-sm">
                    <span className="text-gray-600">Deadline: </span>
                    <span className={isOverdue ? 'text-red-600' : 'text-gray-900'}>
                      {new Date(goal.deadline).toLocaleDateString()}
                    </span>
                    {!isComplete && (
                      <span className={`ml-2 ${isOverdue ? 'text-red-600' : 'text-gray-600'}`}>
                        ({isOverdue ? 'Overdue' : `${daysRemaining} days left`})
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => openUpdateDialog(goal)}
                    className="flex-1 bg-teal-600 hover:bg-teal-700"
                    disabled={isComplete}
                  >
                    Update Progress
                  </Button>
                  <Button
                    onClick={() => onDeleteGoal(goal.id)}
                    variant="outline"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Financial Goal</DialogTitle>
            <DialogDescription>Set a new savings or financial target</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Goal Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Emergency Fund"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your goal"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="targetAmount">Target Amount</Label>
                <Input
                  id="targetAmount"
                  type="number"
                  value={formData.targetAmount}
                  onChange={(e) => setFormData({ ...formData, targetAmount: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentAmount">Current Amount</Label>
                <Input
                  id="currentAmount"
                  type="number"
                  value={formData.currentAmount}
                  onChange={(e) => setFormData({ ...formData, currentAmount: parseFloat(e.target.value) })}
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline</Label>
              <Input
                id="deadline"
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="color">Color</Label>
              <div className="flex gap-2">
                <Input
                  id="color"
                  type="color"
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-20 h-10"
                />
                <Input
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  placeholder="#14b8a6"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-teal-600 hover:bg-teal-700">
              Create Goal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Goal Progress</DialogTitle>
            <DialogDescription>Add funds to your goal</DialogDescription>
          </DialogHeader>
          {selectedGoal && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Current Progress</p>
                <p className="text-teal-600">
                  ${selectedGoal.currentAmount.toLocaleString()} / ${selectedGoal.targetAmount.toLocaleString()}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="updateAmount">Amount to Add</Label>
                <Input
                  id="updateAmount"
                  type="number"
                  step="0.01"
                  value={updateAmount}
                  onChange={(e) => setUpdateAmount(parseFloat(e.target.value))}
                  placeholder="0.00"
                />
              </div>
              {updateAmount > 0 && (
                <div>
                  <p className="text-sm text-gray-600">New Total</p>
                  <p className="text-green-600">
                    ${(selectedGoal.currentAmount + updateAmount).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUpdateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateProgress} className="bg-teal-600 hover:bg-teal-700">
              Update Progress
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
