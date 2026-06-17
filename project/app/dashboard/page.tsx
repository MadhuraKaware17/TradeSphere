'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Activity,
  PiggyBank,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Bell,
  LineChart,
  Calendar,
  PieChart,
  Sparkles,
  Newspaper,
  Zap,
  Users,
  Eye,
  EyeOff,
} from 'lucide-react';

// Mock data
const marketIndices = [
  { name: 'NIFTY 50', value: 24835.35, change: 0.58 },
  { name: 'SENSEX', value: 81376.50, change: 0.47 },
  { name: 'NIFTY BANK', value: 51024.80, change: 0.63 },
];

const portfolio = {
  totalValue: 1548500,
  investedAmount: 1285000,
  dayPnl: 18450,
  dayPnlPercent: 1.21,
  totalPnl: 263500,
  totalPnlPercent: 20.49,
};

const holdings = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', qty: 50, avgPrice: 2450.50, currentPrice: 2984.50 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', qty: 25, avgPrice: 3850.50, currentPrice: 4156.80 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', qty: 80, avgPrice: 1580.50, currentPrice: 1754.65 },
  { symbol: 'INFY', name: 'Infosys', qty: 100, avgPrice: 1380.50, currentPrice: 1582.40 },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', qty: 150, avgPrice: 985.80, currentPrice: 1218.35 },
];

const news = [
  { title: 'RBI keeps repo rate unchanged at 6.5%', source: 'Economic Times', time: '2h ago' },
  { title: 'Tata Motors reports record Q4 profits', source: 'Moneycontrol', time: '4h ago' },
  { title: 'Nifty 50 hits fresh all-time high', source: 'Livemint', time: '6h ago' },
];

const ipos = [
  { name: 'Ola Electric', status: 'open', date: 'Aug 2-6' },
  { name: 'FirstCry', status: 'upcoming', date: 'Aug 5-7' },
];

// Progress bar component
function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('relative h-2 w-full overflow-hidden rounded-full bg-secondary', className)}>
      <div className="h-full bg-primary transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function DashboardPage() {
  const [showBalance, setShowBalance] = useState(true);

  const formatCurrency = (v: number) => showBalance ? `₹${v.toLocaleString('en-IN')}` : '*****';
  const formatPnl = (v: number) => showBalance ? `₹${v.toLocaleString('en-IN')}` : '*****';

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Good Morning, Rahul</h1>
          <p className="text-muted-foreground">Here&apos;s your portfolio summary</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="default" className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="h-4 w-4 mr-2" />
            Add Funds
          </Button>
          <Button variant="outline" onClick={() => setShowBalance(!showBalance)}>
            {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <Wallet className="h-5 w-5 text-blue-400" />
              <span className="text-sm text-muted-foreground">Portfolio Value</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(portfolio.totalValue)}</p>
            <div className="flex items-center gap-1 text-green-400 text-sm mt-1">
              <ArrowUpRight className="h-3 w-3" />
              <span className="mono">{portfolio.dayPnlPercent}% today</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <PiggyBank className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Invested</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(portfolio.investedAmount)}</p>
          </CardContent>
        </Card>

        <Card className={portfolio.dayPnl >= 0 ? 'bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20' : 'bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20'}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <Activity className={`h-5 w-5 ${portfolio.dayPnl >= 0 ? 'text-green-400' : 'text-red-400'}`} />
              <span className="text-sm text-muted-foreground">Today&apos;s P&L</span>
            </div>
            <p className={`text-2xl font-bold ${portfolio.dayPnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {formatPnl(portfolio.dayPnl)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="h-5 w-5 text-teal-400" />
              <span className="text-sm text-muted-foreground">Total Returns</span>
            </div>
            <p className="text-2xl font-bold text-green-400">{formatPnl(portfolio.totalPnl)}</p>
            <p className="text-sm text-muted-foreground">{portfolio.totalPnlPercent}%</p>
          </CardContent>
        </Card>
      </div>

      {/* Health Scores */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">Financial Health</span>
              <span className="text-2xl font-bold text-green-400">72</span>
            </div>
            <ProgressBar value={72} />
            <p className="text-xs text-muted-foreground mt-2">Excellent financial wellness</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">Portfolio Health</span>
              <span className="text-2xl font-bold text-blue-400">68</span>
            </div>
            <ProgressBar value={68} />
            <p className="text-xs text-muted-foreground mt-2">Good diversification</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium">Risk Score</span>
              <span className="text-2xl font-bold text-amber-400">55</span>
            </div>
            <ProgressBar value={55} />
            <p className="text-xs text-muted-foreground mt-2">Moderate risk profile</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Holdings */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Holdings ({holdings.length})</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link href="/portfolio">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {holdings.map((h) => {
                  const currentValue = h.qty * h.currentPrice;
                  const invested = h.qty * h.avgPrice;
                  const pnl = currentValue - invested;
                  const pnlPercent = (pnl / invested) * 100;
                  const isPositive = pnl >= 0;

                  return (
                    <Link
                      key={h.symbol}
                      href={`/stock/${h.symbol}`}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 border border-transparent hover:border-border transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                          <span className="text-sm font-bold">{h.symbol.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium">{h.symbol}</p>
                          <p className="text-xs text-muted-foreground">{h.qty} shares</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="mono font-medium">{showBalance ? `₹${currentValue.toLocaleString('en-IN')}` : '*****'}</p>
                        <p className={cn('mono text-sm', isPositive ? 'text-green-400' : 'text-red-400')}>
                          {showBalance ? (isPositive ? '+' : '') + pnlPercent.toFixed(2) + '%' : '***'}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* AI Insight */}
          <Card className="bg-gradient-to-br from-blue-500/5 to-teal-400/5 border-blue-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blue-400" />
                <CardTitle className="text-sm">AI Insight</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Your portfolio is overweight in IT sector. Consider adding banking stocks for better diversification.
              </p>
              <Button size="sm" className="w-full" variant="outline">
                <Sparkles className="h-4 w-4 mr-2" />
                More Insights
              </Button>
            </CardContent>
          </Card>

          {/* Market Overview */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                Market Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {marketIndices.map((idx) => (
                  <div key={idx.name} className="flex items-center justify-between text-sm">
                    <span>{idx.name}</span>
                    <span className={cn('mono', idx.change >= 0 ? 'text-green-400' : 'text-red-400')}>
                      {idx.change >= 0 ? '+' : ''}{idx.change}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* IPOs */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Upcoming IPOs
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {ipos.map((ipo) => (
                  <div key={ipo.name} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">{ipo.name}</p>
                      <p className="text-xs text-muted-foreground">{ipo.date}</p>
                    </div>
                    <Badge variant={ipo.status === 'open' ? 'default' : 'secondary'} className="text-xs">
                      {ipo.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* News */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Newspaper className="h-4 w-4" />
                  Latest News
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {news.map((n, i) => (
                  <div key={i} className="text-sm">
                    <p className="font-medium line-clamp-1">{n.title}</p>
                    <p className="text-xs text-muted-foreground">{n.source} • {n.time}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link href="/virtual-trading">
          <Card className="hover:border-amber-500/30 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <Zap className="h-5 w-5 text-amber-400" />
              <div>
                <p className="font-medium text-sm">Virtual Trading</p>
                <p className="text-xs text-muted-foreground">Practice with ₹10L</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/copy-trading">
          <Card className="hover:border-blue-500/30 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <Users className="h-5 w-5 text-blue-400" />
              <div>
                <p className="font-medium text-sm">Copy Trading</p>
                <p className="text-xs text-muted-foreground">Follow top investors</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/ai-advisor">
          <Card className="hover:border-amber-400/30 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <div>
                <p className="font-medium text-sm">AI Advisor</p>
                <p className="text-xs text-muted-foreground">Get personalized advice</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/goals">
          <Card className="hover:border-green-500/30 transition-colors cursor-pointer">
            <CardContent className="p-4 flex items-center gap-3">
              <Target className="h-5 w-5 text-green-400" />
              <div>
                <p className="font-medium text-sm">Goal Planning</p>
                <p className="text-xs text-muted-foreground">Plan investments</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
