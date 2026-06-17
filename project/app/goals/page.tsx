'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Target, Plus, TrendingUp, Calendar, DollarSign, Sparkles,
  Home, Car, GraduationCap, Plane, Heart, PiggyBank, Wallet,
  CheckCircle, AlertCircle, ArrowRight
} from 'lucide-react';

const goals = [
  {
    id: 1,
    name: 'Dream House',
    type: 'house',
    targetAmount: 5000000,
    currentAmount: 1250000,
    targetDate: '2029-06-15',
    monthlyContribution: 25000,
    probability: 72,
    status: 'on_track',
    icon: Home,
  },
  {
    id: 2,
    name: 'Retirement Fund',
    type: 'retirement',
    targetAmount: 50000000,
    currentAmount: 4500000,
    targetDate: '2045-06-15',
    monthlyContribution: 15000,
    probability: 68,
    status: 'needs_attention',
    icon: PiggyBank,
  },
  {
    id: 3,
    name: 'Child Education',
    type: 'education',
    targetAmount: 2000000,
    currentAmount: 450000,
    targetDate: '2032-06-15',
    monthlyContribution: 10000,
    probability: 85,
    status: 'on_track',
    icon: GraduationCap,
  },
  {
    id: 4,
    name: 'Europe Trip',
    type: 'vacation',
    targetAmount: 500000,
    currentAmount: 380000,
    targetDate: '2025-12-15',
    monthlyContribution: 5000,
    probability: 94,
    status: 'ahead',
    icon: Plane,
  },
];

const goalTypes = [
  { value: 'house', label: 'Buy House', icon: Home },
  { value: 'car', label: 'New Car', icon: Car },
  { value: 'education', label: 'Education', icon: GraduationCap },
  { value: 'vacation', label: 'Vacation', icon: Plane },
  { value: 'wedding', label: 'Wedding', icon: Heart },
  { value: 'retirement', label: 'Retirement', icon: PiggyBank },
  { value: 'emergency', label: 'Emergency Fund', icon: Wallet },
];

export default function GoalsPage() {
  const [showNewGoal, setShowNewGoal] = useState(false);
  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN')}`;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ahead': return 'text-green-400';
      case 'on_track': return 'text-blue-400';
      case 'needs_attention': return 'text-amber-400';
      case 'behind': return 'text-red-400';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ahead': return 'bg-green-400/10 text-green-400';
      case 'on_track': return 'bg-blue-400/10 text-blue-400';
      case 'needs_attention': return 'bg-amber-400/10 text-amber-400';
      case 'behind': return 'bg-red-400/10 text-red-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalCurrent = goals.reduce((sum, g) => sum + g.currentAmount, 0);

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Target className="h-8 w-8 text-blue-400" />
            Life Goals
          </h1>
          <p className="text-muted-foreground mt-1">Plan and track your financial goals</p>
        </div>
        <Dialog open={showNewGoal} onOpenChange={setShowNewGoal}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label>Goal Type</Label>
                <Select defaultValue="house">
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select goal type" />
                  </SelectTrigger>
                  <SelectContent>
                    {goalTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          <type.icon className="h-4 w-4" />
                          {type.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Goal Name</Label>
                <Input placeholder="e.g., My Dream House" className="mt-2" />
              </div>
              <div>
                <Label>Target Amount</Label>
                <Input type="number" placeholder="5000000" className="mt-2" />
              </div>
              <div>
                <Label>Target Date</Label>
                <Input type="date" className="mt-2" />
              </div>
              <div>
                <Label>Monthly Contribution</Label>
                <Input type="number" placeholder="25000" className="mt-2" />
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Create Goal</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Goals Value</p>
                <p className="text-2xl font-bold mt-1">{formatCurrency(totalTarget)}</p>
              </div>
              <Target className="h-10 w-10 text-blue-400 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Saved So Far</p>
                <p className="text-2xl font-bold mt-1 text-green-400">{formatCurrency(totalCurrent)}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-muted-foreground opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-bold mt-1">
                  {((totalCurrent / totalTarget) * 100).toFixed(1)}%
                </p>
              </div>
              <Sparkles className="h-10 w-10 text-muted-foreground opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          const remaining = goal.targetAmount - goal.currentAmount;
          const monthsLeft = Math.max(
            1,
            Math.ceil((new Date(goal.targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30))
          );
          const requiredMonthly = remaining / monthsLeft;

          return (
            <Card key={goal.id} className="hover:border-blue-500/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'h-12 w-12 rounded-xl flex items-center justify-center',
                      goal.status === 'ahead' && 'bg-green-400/20',
                      goal.status === 'on_track' && 'bg-blue-400/20',
                      goal.status === 'needs_attention' && 'bg-amber-400/20',
                    )}>
                      <goal.icon className={cn(
                        'h-6 w-6',
                        goal.status === 'ahead' && 'text-green-400',
                        goal.status === 'on_track' && 'text-blue-400',
                        goal.status === 'needs_attention' && 'text-amber-400',
                      )} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{goal.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(goal.targetDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'short' })}
                      </p>
                    </div>
                  </div>
                  <Badge className={getStatusBadge(goal.status)}>
                    {goal.status === 'ahead' && 'Ahead'}
                    {goal.status === 'on_track' && 'On Track'}
                    {goal.status === 'needs_attention' && 'Needs Attention'}
                  </Badge>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className={getStatusColor(goal.status)}>{progress.toFixed(1)}%</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-secondary">
                    <div
                      className={cn(
                        'h-full rounded-full transition-all',
                        goal.status === 'ahead' && 'bg-green-500',
                        goal.status === 'on_track' && 'bg-blue-500',
                        goal.status === 'needs_attention' && 'bg-amber-500',
                      )}
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Amounts */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Target</p>
                    <p className="font-medium">{formatCurrency(goal.targetAmount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Achieved</p>
                    <p className="font-medium text-green-400">{formatCurrency(goal.currentAmount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Monthly SIP</p>
                    <p className="font-medium">{formatCurrency(goal.monthlyContribution)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Required</p>
                    <p className={cn(
                      'font-medium',
                      requiredMonthly > goal.monthlyContribution ? 'text-amber-400' : 'text-green-400'
                    )}>
                      {formatCurrency(requiredMonthly)}/mo
                    </p>
                  </div>
                </div>

                {/* AI Probability */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-blue-400" />
                    <span className="text-sm">Success Probability</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 rounded-full bg-secondary">
                      <div
                        className={cn(
                          'h-full rounded-full',
                          goal.probability >= 70 ? 'bg-green-500' : goal.probability >= 50 ? 'bg-amber-500' : 'bg-red-500'
                        )}
                        style={{ width: `${goal.probability}%` }}
                      />
                    </div>
                    <span className="font-bold">{goal.probability}%</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" className="flex-1">
                    <DollarSign className="h-4 w-4 mr-1" />
                    Add Funds
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Adjust Plan
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* AI Insights */}
      <Card className="bg-gradient-to-br from-blue-500/10 to-teal-400/5 border-blue-500/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-400" />
            <CardTitle>AI Recommendations</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-green-400/10">
              <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
              <div>
                <p className="font-medium">Europe Trip on Track</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Increase monthly contribution to ₹6,000 to finish 2 months early.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-400/10">
              <AlertCircle className="h-5 w-5 text-amber-400 mt-0.5" />
              <div>
                <p className="font-medium">Retirement Goal Needs Boost</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Current trajectory falls short by ₹18L. Consider increasing SIP to ₹20,000/month.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
