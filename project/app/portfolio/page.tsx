'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, Eye, EyeOff, Download, ArrowUpRight, PieChart, BarChart3 } from 'lucide-react';

const portfolio = {
  totalValue: 1548500,
  investedAmount: 1285000,
  cashBalance: 18500,
  dayPnl: 18450,
  dayPnlPercent: 1.21,
  totalPnl: 263500,
  totalPnlPercent: 20.49,
};

const holdings = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', qty: 50, avgPrice: 2450.50, currentPrice: 2984.50, sector: 'Energy' },
  { symbol: 'TCS', name: 'Tata Consultancy Services', qty: 25, avgPrice: 3850.50, currentPrice: 4156.80, sector: 'IT' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', qty: 80, avgPrice: 1580.50, currentPrice: 1754.65, sector: 'Banking' },
  { symbol: 'INFY', name: 'Infosys', qty: 100, avgPrice: 1380.50, currentPrice: 1582.40, sector: 'IT' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', qty: 150, avgPrice: 985.80, currentPrice: 1218.35, sector: 'Banking' },
];

const allocation = [
  { sector: 'IT', value: 35, color: '#3B82F6' },
  { sector: 'Banking', value: 30, color: '#10B981' },
  { sector: 'Energy', value: 20, color: '#F59E0B' },
  { sector: 'Others', value: 15, color: '#6B7280' },
];

function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('relative h-2 w-full overflow-hidden rounded-full bg-secondary', className)}>
      <div className="h-full bg-primary transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function PortfolioPage() {
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (v: number) => showBalance ? `₹${v.toLocaleString('en-IN')}` : '*****';

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            Portfolio
            <Badge variant="secondary" className="text-sm">Main</Badge>
          </h1>
          <p className="text-muted-foreground">Your investment holdings</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => setShowBalance(!showBalance)}>
            {showBalance ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
            {showBalance ? 'Hide' : 'Show'}
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Value</p>
            <p className="text-2xl font-bold">{formatCurrency(portfolio.totalValue)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Invested</p>
            <p className="text-2xl font-bold">{formatCurrency(portfolio.investedAmount)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Returns</p>
            <p className="text-2xl font-bold text-green-400">{formatCurrency(portfolio.totalPnl)}</p>
            <p className="text-sm text-muted-foreground">{portfolio.totalPnlPercent}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Holdings</p>
            <p className="text-2xl font-bold">{holdings.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="holdings">
        <TabsList>
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="allocation">Allocation</TabsTrigger>
        </TabsList>

        <TabsContent value="holdings" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border text-left text-sm text-muted-foreground">
                      <th className="p-4 font-medium">Stock</th>
                      <th className="p-4 font-medium text-right">Qty</th>
                      <th className="p-4 font-medium text-right">Avg Price</th>
                      <th className="p-4 font-medium text-right">Current</th>
                      <th className="p-4 font-medium text-right">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holdings.map((h) => {
                      const pnl = h.qty * h.currentPrice - h.qty * h.avgPrice;
                      const pnlPercent = (pnl / (h.qty * h.avgPrice)) * 100;
                      const isPositive = pnl >= 0;

                      return (
                        <tr key={h.symbol} className="border-b border-border hover:bg-muted/50">
                          <td className="p-4">
                            <Link href={`/stock/${h.symbol}`} className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                                <span className="font-bold">{h.symbol.charAt(0)}</span>
                              </div>
                              <div>
                                <p className="font-medium">{h.symbol}</p>
                                <p className="text-xs text-muted-foreground">{h.name}</p>
                              </div>
                            </Link>
                          </td>
                          <td className="p-4 text-right mono">{h.qty}</td>
                          <td className="p-4 text-right mono">{h.avgPrice.toLocaleString()}</td>
                          <td className="p-4 text-right mono font-medium">{h.currentPrice.toLocaleString()}</td>
                          <td className={cn('p-4 text-right mono', isPositive ? 'text-green-400' : 'text-red-400')}>
                            {showBalance ? `₹${Math.abs(pnl).toLocaleString()}` : '*****'}
                            <span className="text-xs ml-1">({pnlPercent.toFixed(2)}%)</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="allocation" className="mt-4">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChart className="h-5 w-5" />
                  Sector Allocation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {allocation.map((a) => (
                    <div key={a.sector}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: a.color }} />
                          <span className="text-sm">{a.sector}</span>
                        </div>
                        <span className="text-sm">{a.value}%</span>
                      </div>
                      <ProgressBar value={a.value} />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between"><span className="text-muted-foreground">1D Returns</span><span className="text-green-400 mono">+1.21%</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">1W Returns</span><span className="text-green-400 mono">+3.85%</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">1M Returns</span><span className="text-green-400 mono">+8.52%</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">1Y Returns</span><span className="text-green-400 mono">+24.80%</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">All Time</span><span className="text-green-400 mono">+20.49%</span></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
