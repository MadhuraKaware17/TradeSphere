'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import {
  Zap, TrendingUp, TrendingDown, Trophy, Medal, Crown, Target,
  Play, Pause, RotateCcw, Users, Clock, DollarSign, BarChart3,
  LineChart, Wallet, ArrowUpRight, ArrowDownRight, ChevronRight
} from 'lucide-react';

const virtualAccount = {
  balance: 850000,
  invested: 150000,
  holdingsValue: 165000,
  totalPnl: 15000,
  totalPnlPercent: 1.5,
  dayPnl: 5200,
  dayPnlPercent: 0.52,
};

const virtualHoldings = [
  { symbol: 'RELIANCE', qty: 50, avgPrice: 2450, currentPrice: 2984.50, pnl: 26700, pnlPercent: 21.8 },
  { symbol: 'TCS', qty: 15, avgPrice: 3800, currentPrice: 4156.80, pnl: 5352, pnlPercent: 9.4 },
  { symbol: 'HDFCBANK', qty: 30, avgPrice: 1680, currentPrice: 1754.65, pnl: 2239.50, pnlPercent: 4.4 },
];

const activeCompetitions = [
  { id: 1, name: 'Weekly Trading Challenge', participants: 1245, prize: 50000, daysLeft: 3, rank: 45 },
  { id: 2, name: 'Monthly Masters', participants: 3456, prize: 100000, daysLeft: 12, rank: 128 },
];

const leaderboard = [
  { rank: 1, name: 'TradeMaster_Pro', returns: 24.5, avatar: 'TM' },
  { rank: 2, name: 'WealthBuilder', returns: 21.8, avatar: 'WB' },
  { rank: 3, name: 'StockKing', returns: 19.2, avatar: 'SK' },
  { rank: 4, name: 'InvestorElite', returns: 17.5, avatar: 'IE' },
  { rank: 5, name: 'MarketNinja', returns: 15.8, avatar: 'MN' },
];

export default function VirtualTradingPage() {
  const [tradingTab, setTradingTab] = useState('portfolio');
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [selectedStock, setSelectedStock] = useState('RELIANCE');
  const [quantity, setQuantity] = useState(10);

  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Zap className="h-8 w-8 text-amber-400" />
            Virtual Trading Arena
          </h1>
          <p className="text-muted-foreground mt-1">Practice trading with ₹10 Lakh virtual capital</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset Portfolio
          </Button>
          <Badge className="bg-amber-400/10 text-amber-400">
            <Trophy className="h-3 w-3 mr-1" />
            Rank #45
          </Badge>
        </div>
      </div>

      {/* Virtual Account Summary */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-500/20 to-amber-500/5 border-amber-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <Wallet className="h-5 w-5 text-amber-400" />
              <span className="text-sm text-muted-foreground">Available Cash</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(virtualAccount.balance)}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <BarChart3 className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Holdings Value</span>
            </div>
            <p className="text-2xl font-bold">{formatCurrency(virtualAccount.holdingsValue)}</p>
          </CardContent>
        </Card>

        <Card className={virtualAccount.dayPnl >= 0 ? 'border-green-500/30' : 'border-red-500/30'}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              {virtualAccount.dayPnl >= 0 ? (
                <ArrowUpRight className="h-5 w-5 text-green-400" />
              ) : (
                <ArrowDownRight className="h-5 w-5 text-red-400" />
              )}
              <span className="text-sm text-muted-foreground">Today's P&L</span>
            </div>
            <p className={cn('text-2xl font-bold', virtualAccount.dayPnl >= 0 ? 'text-green-400' : 'text-red-400')}>
              {virtualAccount.dayPnl >= 0 ? '+' : ''}{formatCurrency(virtualAccount.dayPnl)}
            </p>
          </CardContent>
        </Card>

        <Card className={virtualAccount.totalPnl >= 0 ? 'border-green-500/30' : 'border-red-500/30'}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <LineChart className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Total Returns</span>
            </div>
            <p className={cn('text-2xl font-bold', virtualAccount.totalPnl >= 0 ? 'text-green-400' : 'text-red-400')}>
              {virtualAccount.totalPnl >= 0 ? '+' : ''}{formatCurrency(virtualAccount.totalPnl)}
            </p>
            <p className="text-sm text-muted-foreground">({virtualAccount.totalPnlPercent >= 0 ? '+' : ''}{virtualAccount.totalPnlPercent}%)</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Trading Panel */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Virtual Trading
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={tradingTab} onValueChange={setTradingTab}>
              <TabsList className="grid grid-cols-3 w-full mb-4">
                <TabsTrigger value="portfolio">Holdings</TabsTrigger>
                <TabsTrigger value="trade">Trade</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
              </TabsList>

              <TabsContent value="portfolio" className="mt-0">
                <div className="space-y-3">
                  {virtualHoldings.map((holding) => (
                    <div
                      key={holding.symbol}
                      className="flex items-center justify-between p-4 rounded-lg border hover:border-blue-500/30 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <Link href={`/stock/${holding.symbol}`}>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                              <span className="font-bold">{holding.symbol.charAt(0)}</span>
                            </div>
                            <div>
                              <p className="font-medium">{holding.symbol}</p>
                              <p className="text-xs text-muted-foreground">{holding.qty} shares</p>
                            </div>
                          </div>
                        </Link>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Avg</p>
                          <p className="font-medium">{formatCurrency(holding.avgPrice)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">Current</p>
                          <p className="font-medium">{formatCurrency(holding.currentPrice)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">P&L</p>
                          <p className={cn(
                            'font-bold',
                            holding.pnl >= 0 ? 'text-green-400' : 'text-red-400'
                          )}>
                            {holding.pnl >= 0 ? '+' : ''}{formatCurrency(holding.pnl)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={cn(
                            'font-medium',
                            holding.pnlPercent >= 0 ? 'text-green-400' : 'text-red-400'
                          )}>
                            {holding.pnlPercent >= 0 ? '+' : ''}{holding.pnlPercent.toFixed(2)}%
                          </p>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-400 border-red-400/30"
                          onClick={() => {
                            setSelectedStock(holding.symbol);
                            setOrderType('sell');
                            setTradingTab('trade');
                          }}
                        >
                          Sell
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="trade" className="mt-0">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground">Stock</label>
                      <Input
                        value={selectedStock}
                        onChange={(e) => setSelectedStock(e.target.value.toUpperCase())}
                        placeholder="Enter symbol..."
                        className="mt-2"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        variant={orderType === 'buy' ? 'default' : 'outline'}
                        className={orderType === 'buy' ? 'bg-green-600 hover:bg-green-700' : ''}
                        onClick={() => setOrderType('buy')}
                      >
                        Buy
                      </Button>
                      <Button
                        variant={orderType === 'sell' ? 'default' : 'outline'}
                        className={orderType === 'sell' ? 'bg-red-600 hover:bg-red-700' : ''}
                        onClick={() => setOrderType('sell')}
                      >
                        Sell
                      </Button>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Quantity</label>
                      <Input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                        className="mt-2"
                      />
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Price (Market)</span>
                        <span>₹2,984.50</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Order Value</span>
                        <span className="font-medium">{formatCurrency(2984.50 * quantity)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Available</span>
                        <span>{formatCurrency(virtualAccount.balance)}</span>
                      </div>
                    </div>
                    <Button
                      className={cn(
                        'w-full',
                        orderType === 'buy' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                      )}
                    >
                      Place {orderType === 'buy' ? 'Buy' : 'Sell'} Order
                    </Button>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/30">
                    <p className="text-sm text-muted-foreground mb-2">Quick Trade</p>
                    <div className="grid grid-cols-2 gap-2">
                      {['RELIANCE', 'TCS', 'HDFCBANK', 'INFY'].map((s) => (
                        <Button
                          key={s}
                          variant={selectedStock === s ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedStock(s)}
                        >
                          {s}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="orders" className="mt-0">
                <div className="text-center py-8">
                  <LineChart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No orders executed yet</p>
                  <p className="text-sm text-muted-foreground mt-1">Your executed trades will appear here</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Active Competitions */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                <CardTitle className="text-base">Active Competitions</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeCompetitions.map((comp) => (
                  <div key={comp.id} className="p-3 rounded-lg border hover:border-blue-500/30 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{comp.name}</span>
                      <Badge className="bg-amber-400/10 text-amber-400">
                        <DollarSign className="h-3 w-3 mr-1" />
                        {formatCurrency(comp.prize)}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        <Users className="h-3 w-3 mr-1 inline" />
                        {comp.participants.toLocaleString()}
                      </span>
                      <span className="text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1 inline" />
                        {comp.daysLeft} days left
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Your Rank</span>
                      <Badge variant="secondary">#{comp.rank}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Competitions
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Medal className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-base">Top Traders</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {leaderboard.map((trader) => (
                  <div key={trader.rank} className="flex items-center gap-3">
                    <div className={cn(
                      'h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold',
                      trader.rank === 1 && 'bg-amber-400/20 text-amber-400',
                      trader.rank === 2 && 'bg-slate-400/20 text-slate-400',
                      trader.rank === 3 && 'bg-orange-400/20 text-orange-400',
                      trader.rank > 3 && 'bg-muted'
                    )}>
                      {trader.rank === 1 ? <Crown className="h-4 w-4" /> : trader.rank}
                    </div>
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">
                      {trader.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{trader.name}</p>
                    </div>
                    <span className="text-green-400 font-medium text-sm">+{trader.returns}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
