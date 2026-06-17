'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Users, UserPlus, TrendingUp, TrendingDown, Star, Zap, Target,
  Calendar, Clock, Shield, Award, Copy, ChevronRight, Filter
} from 'lucide-react';

const topTraders = [
  {
    id: '1',
    name: 'WealthBuilder',
    avatar: 'WB',
    verified: true,
    followers: 25420,
    returns: 34.5,
    returns1y: 45.2,
    winRate: 78,
    trades: 342,
    riskScore: 'Moderate',
    strategy: 'Growth + Dividend',
    holdings: ['RELIANCE', 'TCS', 'HDFCBANK', 'INFY'],
    bio: 'Fundamentals-first approach with 15 years of experience.',
    copiers: 1250,
    minCopy: 10000,
  },
  {
    id: '2',
    name: 'TechnicalTrader',
    avatar: 'TT',
    verified: true,
    followers: 18950,
    returns: 28.3,
    returns1y: 38.7,
    winRate: 72,
    trades: 892,
    riskScore: 'High',
    strategy: 'Swing Trading',
    holdings: ['TATAMOTORS', 'ADANIENT', 'IRCTC'],
    bio: 'Technical analysis expert. Focus on momentum and breakouts.',
    copiers: 890,
    minCopy: 15000,
  },
  {
    id: '3',
    name: 'ConservativeValue',
    avatar: 'CV',
    verified: true,
    followers: 12300,
    returns: 18.2,
    returns1y: 22.5,
    winRate: 85,
    trades: 156,
    riskScore: 'Low',
    strategy: 'Value Investing',
    holdings: ['HUL', 'ITC', 'NESTLEIND', 'COLPAL'],
    bio: 'Defensive portfolio with steady dividend income.',
    copiers: 2100,
    minCopy: 5000,
  },
  {
    id: '4',
    name: 'MomentumMaster',
    avatar: 'MM',
    verified: false,
    followers: 8900,
    returns: 42.8,
    returns1y: 56.3,
    winRate: 68,
    trades: 1205,
    riskScore: 'High',
    strategy: 'Momentum Trading',
    holdings: ['BHARTIARTL', 'WIPRO', 'SBIN'],
    bio: 'High risk, high reward momentum strategy.',
    copiers: 560,
    minCopy: 20000,
  },
];

const myCopyTrades = [
  {
    traderId: '1',
    traderName: 'WealthBuilder',
    allocation: 50000,
    currentPnl: 4500,
    pnlPercent: 9,
    startedAt: '2026-03-15',
    status: 'active',
  },
  {
    traderId: '3',
    traderName: 'ConservativeValue',
    allocation: 25000,
    currentPnl: 2100,
    pnlPercent: 8.4,
    startedAt: '2026-04-01',
    status: 'active',
  },
];

export default function CopyTradingPage() {
  const [activeTab, setActiveTab] = useState('discover');
  const [copyAmount, setCopyAmount] = useState(10000);
  const [selectedTrader, setSelectedTrader] = useState<string | null>(null);

  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN')}`;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Users className="h-8 w-8 text-blue-400" />
            Copy Trading
          </h1>
          <p className="text-muted-foreground mt-1">Follow and replicate strategies of top investors</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Badge className="bg-green-400/10 text-green-400">
            <Copy className="h-3 w-3 mr-1" />
            {myCopyTrades.length} Active
          </Badge>
        </div>
      </div>

      {/* My Copy Stats */}
      {myCopyTrades.length > 0 && (
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-500/30">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total Allocated</p>
              <p className="text-2xl font-bold">{formatCurrency(myCopyTrades.reduce((s, t) => s + t.allocation, 0))}</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-green-500/20 to-green-500/5 border-green-500/30">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Total P&L</p>
              <p className="text-2xl font-bold text-green-400">
                +{formatCurrency(myCopyTrades.reduce((s, t) => s + t.currentPnl, 0))}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground mb-1">Avg Win Rate</p>
              <p className="text-2xl font-bold">75%</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="discover">Discover Traders</TabsTrigger>
          <TabsTrigger value="my-copies">My Copies</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        <TabsContent value="discover" className="mt-6">
          <div className="grid gap-6">
            {topTraders.map((trader) => (
              <Card key={trader.id} className="hover:border-blue-500/30 transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Profile */}
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className={cn(
                          'text-xl font-bold',
                          trader.verified ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                        )}>
                          {trader.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{trader.name}</h3>
                          {trader.verified && (
                            <Badge className="bg-blue-500/20 text-blue-400 text-xs">
                              <Shield className="h-3 w-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{trader.strategy}</p>
                        <p className="text-xs text-muted-foreground mt-1">{trader.bio}</p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground">6M Returns</p>
                        <p className="text-lg font-bold text-green-400">+{trader.returns}%</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground">1Y Returns</p>
                        <p className="text-lg font-bold text-green-400">+{trader.returns1y}%</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground">Win Rate</p>
                        <p className="text-lg font-bold">{trader.winRate}%</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground">Trades</p>
                        <p className="text-lg font-bold">{trader.trades}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground">Risk</p>
                        <Badge variant="outline" className={cn(
                          trader.riskScore === 'Low' && 'border-green-500/50 text-green-400',
                          trader.riskScore === 'Moderate' && 'border-amber-500/50 text-amber-400',
                          trader.riskScore === 'High' && 'border-red-500/50 text-red-400',
                        )}>
                          {trader.riskScore}
                        </Badge>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Min Copy</p>
                        <p className="font-medium">{formatCurrency(trader.minCopy)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          <Users className="h-3 w-3 mr-1" />
                          {trader.copiers} copying
                        </Badge>
                      </div>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Trader
                      </Button>
                    </div>
                  </div>

                  {/* Holdings Preview */}
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-muted-foreground mb-2">Top Holdings</p>
                    <div className="flex flex-wrap gap-2">
                      {trader.holdings.map((symbol) => (
                        <Link key={symbol} href={`/stock/${symbol}`}>
                          <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                            {symbol}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my-copies" className="mt-6">
          <div className="grid gap-4">
            {myCopyTrades.map((copy) => (
              <Card key={copy.traderId}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-500/20 text-blue-400">
                          {copy.traderName.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{copy.traderName}</h3>
                        <p className="text-sm text-muted-foreground">
                          Started {new Date(copy.startedAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Allocated</p>
                        <p className="font-medium">{formatCurrency(copy.allocation)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">P&L</p>
                        <p className="font-bold text-green-400">+{formatCurrency(copy.currentPnl)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Return</p>
                        <p className="font-bold text-green-400">+{copy.pnlPercent}%</p>
                      </div>
                      <Badge className="bg-green-400/10 text-green-400">{copy.status}</Badge>
                      <Button variant="outline" size="sm">Manage</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5 text-amber-400" />
                Top Performers - All Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { rank: 1, name: 'WealthBuilder', returns: 156.2, copiers: 1250, badge: 'gold' },
                  { rank: 2, name: 'MomentumMaster', returns: 142.8, copiers: 560, badge: 'silver' },
                  { rank: 3, name: 'TechnicalTrader', returns: 128.5, copiers: 890, badge: 'bronze' },
                  { rank: 4, name: 'ValueSeeker', returns: 98.5, copiers: 2100, badge: null },
                  { rank: 5, name: 'GrowthHunter', returns: 87.2, copiers: 340, badge: null },
                ].map((item) => (
                  <div key={item.rank} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50">
                    <div className={cn(
                      'h-10 w-10 rounded-full flex items-center justify-center font-bold',
                      item.badge === 'gold' && 'bg-amber-500 text-background',
                      item.badge === 'silver' && 'bg-slate-400 text-background',
                      item.badge === 'bronze' && 'bg-orange-600 text-background',
                      !item.badge && 'bg-muted'
                    )}>
                      {item.rank}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.copiers} copiers</p>
                    </div>
                    <p className="text-xl font-bold text-green-400">+{item.returns}%</p>
                    <Button variant="outline" size="sm">View</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
