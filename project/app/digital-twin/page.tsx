'use client';

import React, { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  User, Wallet, Building, Car, GraduationCap, Plane, Heart, PiggyBank,
  TrendingUp, TrendingDown, AlertCircle, Target, Calendar, DollarSign,
  BarChart3, LineChart, Sparkles, RefreshCw, ChevronRight
} from 'lucide-react';

function ProgressBar({ value, max = 100, className, color = 'bg-blue-500' }: {
  value: number;
  max?: number;
  className?: string;
  color?: string;
}) {
  const percent = Math.min((value / max) * 100, 100);
  return (
    <div className={cn('relative h-3 w-full overflow-hidden rounded-full bg-secondary', className)}>
      <div className={cn('h-full transition-all rounded-full', color)} style={{ width: `${percent}%` }} />
    </div>
  );
}

const simulationScenarios = [
  { id: 'marriage', name: 'Marriage', icon: Heart, cost: 1500000 },
  { id: 'house', name: 'Buy House', icon: Building, cost: 5000000 },
  { id: 'car', name: 'New Car', icon: Car, cost: 800000 },
  { id: 'education', name: 'Education', icon: GraduationCap, cost: 2000000 },
  { id: 'vacation', name: 'Dream Vacation', icon: Plane, cost: 300000 },
  { id: 'retirement', name: 'Retirement', icon: PiggyBank, cost: 50000000 },
];

export default function DigitalTwinPage() {
  const [profile, setProfile] = useState({
    salary: 120000,
    otherIncome: 15000,
    fixed_deposits: 500000,
    mutual_funds: 850000,
    stocks: 420000,
    gold: 250000,
    real_estate: 7500000,
    cash: 180000,
    home_loan: 3500000,
    personal_loan: 200000,
    monthly_expenses: 65000,
  });

  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [simulationYear, setSimulationYear] = useState(5);

  const calculations = useMemo(() => {
    const totalAssets = profile.fixed_deposits + profile.mutual_funds + profile.stocks +
                        profile.gold + profile.real_estate + profile.cash;
    const totalLiabilities = profile.home_loan + profile.personal_loan;
    const netWorth = totalAssets - totalLiabilities;
    const monthlySavings = profile.salary + profile.otherIncome - profile.monthly_expenses;
    const yearlySavings = monthlySavings * 12;

    // Projection calculation (8% annual growth)
    const projectedNetWorth = netWorth * Math.pow(1.08, simulationYear) + (yearlySavings * ((Math.pow(1.08, simulationYear) - 1) / 0.08));
    const projected2030 = netWorth * Math.pow(1.08, 5) + (yearlySavings * 5.87);
    const projected2040 = netWorth * Math.pow(1.08, 15) + (yearlySavings * 27.15);

    return {
      totalAssets,
      totalLiabilities,
      netWorth,
      monthlySavings,
      yearlySavings,
      projectedNetWorth,
      projected2030,
      projected2040,
    };
  }, [profile, simulationYear]);

  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  const handleScenario = (scenarioId: string) => {
    setActiveScenario(scenarioId);
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <User className="h-8 w-8 text-blue-400" />
            Financial Digital Twin
          </h1>
          <p className="text-muted-foreground mt-1">Your complete financial simulation & projection engine</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Badge className="bg-blue-400/10 text-blue-400">
            <Sparkles className="h-3 w-3 mr-1" />
            AI Powered
          </Badge>
        </div>
      </div>

      {/* Net Worth Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-500/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Current Net Worth</span>
              <TrendingUp className="h-5 w-5 text-green-400" />
            </div>
            <p className="text-4xl font-bold">{formatCurrency(calculations.netWorth)}</p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Assets:</span>
              <span className="text-green-400">{formatCurrency(calculations.totalAssets)}</span>
              <span className="text-muted-foreground mx-2">|</span>
              <span className="text-muted-foreground">Liabilities:</span>
              <span className="text-red-400">{formatCurrency(calculations.totalLiabilities)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-teal-500/20 to-teal-500/5 border-teal-500/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">2030 Projection</span>
              <Calendar className="h-5 w-5 text-teal-400" />
            </div>
            <p className="text-4xl font-bold text-teal-400">{formatCurrency(calculations.projected2030)}</p>
            <div className="mt-4 text-sm text-muted-foreground">
              Based on 8% annual growth rate
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">2040 Projection</span>
              <Target className="h-5 w-5 text-amber-400" />
            </div>
            <p className="text-4xl font-bold text-amber-400">{formatCurrency(calculations.projected2040)}</p>
            <div className="mt-4 text-sm text-muted-foreground">
              Path to financial freedom
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Assets & Liabilities */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Financial Profile
            </CardTitle>
            <CardDescription>Enter your financial details for accurate projections</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="assets">
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="assets">Assets</TabsTrigger>
                <TabsTrigger value="liabilities">Liabilities</TabsTrigger>
              </TabsList>

              <TabsContent value="assets" className="mt-4 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { key: 'salary', label: 'Monthly Salary', icon: DollarSign },
                    { key: 'otherIncome', label: 'Other Income', icon: TrendingUp },
                    { key: 'fixed_deposits', label: 'Fixed Deposits', icon: PiggyBank },
                    { key: 'mutual_funds', label: 'Mutual Funds', icon: BarChart3 },
                    { key: 'stocks', label: 'Stocks', icon: LineChart },
                    { key: 'gold', label: 'Gold', icon: Wallet },
                    { key: 'real_estate', label: 'Real Estate', icon: Building },
                    { key: 'cash', label: 'Cash', icon: DollarSign },
                  ].map((item) => (
                    <div key={item.key}>
                      <Label className="flex items-center gap-2">
                        <item.icon className="h-4 w-4 text-muted-foreground" />
                        {item.label}
                      </Label>
                      <Input
                        type="number"
                        value={profile[item.key as keyof typeof profile]}
                        onChange={(e) => setProfile({ ...profile, [item.key]: parseInt(e.target.value) || 0 })}
                        className="mt-2"
                      />
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="liabilities" className="mt-4 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-muted-foreground" />
                      Home Loan
                    </Label>
                    <Input
                      type="number"
                      value={profile.home_loan}
                      onChange={(e) => setProfile({ ...profile, home_loan: parseInt(e.target.value) || 0 })}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label className="flex items-center gap-2">
                      <Wallet className="h-4 w-4 text-muted-foreground" />
                      Personal Loan
                    </Label>
                    <Input
                      type="number"
                      value={profile.personal_loan}
                      onChange={(e) => setProfile({ ...profile, personal_loan: parseInt(e.target.value) || 0 })}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label className="flex items-center gap-2">
                      <Car className="h-4 w-4 text-muted-foreground" />
                      Car Loan
                    </Label>
                    <Input type="number" value={0} className="mt-2" disabled />
                  </div>
                  <div>
                    <Label className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      Credit Card Debt
                    </Label>
                    <Input type="number" value={0} className="mt-2" disabled />
                  </div>
                </div>
                <Separator className="my-4" />
                <div>
                  <Label className="flex items-center gap-2">
                    <TrendingDown className="h-4 w-4 text-muted-foreground" />
                    Monthly Expenses
                  </Label>
                  <Input
                    type="number"
                    value={profile.monthly_expenses}
                    onChange={(e) => setProfile({ ...profile, monthly_expenses: parseInt(e.target.value) || 0 })}
                    className="mt-2"
                  />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* AI Insights Sidebar */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-blue-500/10 to-teal-400/5 border-blue-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-400" />
                <CardTitle className="text-base">AI Analysis</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <TrendingUp className="h-5 w-5 text-green-400 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Strong Asset Base</p>
                    <p className="text-xs text-muted-foreground">Your real estate forms 76% of assets. Consider diversifying.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-400/10">
                  <AlertCircle className="h-5 w-5 text-amber-400 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Debt Alert</p>
                    <p className="text-xs text-muted-foreground">Home loan EMI may impact savings. Review refinancing options.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-400/10">
                  <Target className="h-5 w-5 text-blue-400 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Savings Potential</p>
                    <p className="text-xs text-muted-foreground">Monthly surplus: {formatCurrency(calculations.monthlySavings)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Asset Allocation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: 'Real Estate', value: profile.real_estate, percent: (profile.real_estate / calculations.totalAssets) * 100, color: 'bg-amber-500' },
                  { name: 'Mutual Funds', value: profile.mutual_funds, percent: (profile.mutual_funds / calculations.totalAssets) * 100, color: 'bg-blue-500' },
                  { name: 'Fixed Deposits', value: profile.fixed_deposits, percent: (profile.fixed_deposits / calculations.totalAssets) * 100, color: 'bg-green-500' },
                  { name: 'Stocks', value: profile.stocks, percent: (profile.stocks / calculations.totalAssets) * 100, color: 'bg-teal-500' },
                  { name: 'Gold', value: profile.gold, percent: (profile.gold / calculations.totalAssets) * 100, color: 'bg-yellow-500' },
                  { name: 'Cash', value: profile.cash, percent: (profile.cash / calculations.totalAssets) * 100, color: 'bg-gray-500' },
                ].map((asset) => (
                  <div key={asset.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{asset.name}</span>
                      <span className="mono">{formatCurrency(asset.value)}</span>
                    </div>
                    <ProgressBar value={asset.percent} color={asset.color} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Life Simulation Engine */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-400" />
            Life Simulation Engine
          </CardTitle>
          <CardDescription>See how life events impact your financial future</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {simulationScenarios.map((scenario) => (
              <Button
                key={scenario.id}
                variant={activeScenario === scenario.id ? 'default' : 'outline'}
                className={cn(
                  'h-auto py-4 flex flex-col items-center gap-2',
                  activeScenario === scenario.id && 'bg-blue-600 hover:bg-blue-700'
                )}
                onClick={() => handleScenario(scenario.id)}
              >
                <scenario.icon className="h-6 w-6" />
                <span className="text-sm">{scenario.name}</span>
                <span className="text-xs text-muted-foreground">{formatCurrency(scenario.cost)}</span>
              </Button>
            ))}
          </div>

          {activeScenario && (
            <div className="p-6 rounded-lg bg-gradient-to-r from-blue-500/10 to-teal-400/10 border border-blue-500/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  {React.createElement(simulationScenarios.find(s => s.id === activeScenario)?.icon || DollarSign, { className: 'h-6 w-6 text-blue-400' })}
                  <div>
                    <h3 className="font-semibold">{simulationScenarios.find(s => s.id === activeScenario)?.name} Simulation</h3>
                    <p className="text-sm text-muted-foreground">Cost: {formatCurrency(simulationScenarios.find(s => s.id === activeScenario)?.cost || 0)}</p>
                  </div>
                </div>
                <div className="w-32">
                  <Label>Timeline (Years)</Label>
                  <Input
                    type="number"
                    value={simulationYear}
                    onChange={(e) => setSimulationYear(parseInt(e.target.value) || 5)}
                    min={1}
                    max={30}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-background/50">
                  <p className="text-sm text-muted-foreground">Current Path</p>
                  <p className="text-2xl font-bold">{formatCurrency(calculations.projectedNetWorth)}</p>
                  <p className="text-xs text-muted-foreground">In {simulationYear} years</p>
                </div>
                <div className="p-4 rounded-lg bg-amber-400/10">
                  <p className="text-sm text-muted-foreground">With This Event</p>
                  <p className="text-2xl font-bold text-amber-400">
                    {formatCurrency(calculations.projectedNetWorth - (simulationScenarios.find(s => s.id === activeScenario)?.cost || 0))}
                  </p>
                  <p className="text-xs text-muted-foreground">Impact calculated</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-400/10">
                  <p className="text-sm text-muted-foreground">Success Probability</p>
                  <p className="text-2xl font-bold text-blue-400">
                    {Math.max(0, Math.min(100, Math.round(85 - (simulationScenarios.find(s => s.id === activeScenario)?.cost || 0) / 100000)))}%
                  </p>
                  <p className="text-xs text-muted-foreground">AI Estimated</p>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Save Simulation
                </Button>
                <Button variant="outline">
                  Create Plan
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
