'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Sparkles, TrendingUp, TrendingDown, Target, Star, StarOff,
  Zap, Filter, RefreshCw, ArrowUpRight, Search, Clock
} from 'lucide-react';

const opportunities = {
  undervalued: [
    { symbol: 'TATASTEEL', name: 'Tata Steel', price: 148.65, target: 185, upside: 24.5, pe: 4.2, sector: 'Metals', score: 92 },
    { symbol: 'SBIN', name: 'State Bank of India', price: 825.40, target: 980, upside: 18.7, pe: 8.5, sector: 'Banking', score: 88 },
    { symbol: 'ONGC', name: 'ONGC', price: 245.30, target: 290, upside: 18.2, pe: 5.1, sector: 'Energy', score: 85 },
    { symbol: 'COALINDIA', name: 'Coal India', price: 485.60, target: 550, upside: 13.3, pe: 6.8, sector: 'Mining', score: 82 },
  ],
  momentum: [
    { symbol: 'TATAMOTORS', name: 'Tata Motors', price: 978.50, change5d: 12.5, volume: '45M', rsi: 68, sector: 'Auto', score: 90 },
    { symbol: 'ADANIENT', name: 'Adani Enterprises', price: 2450.80, change5d: 18.2, volume: '28M', rsi: 72, sector: 'Conglomerate', score: 86 },
    { symbol: 'IRCTC', name: 'IRCTC', price: 920.45, change5d: 8.5, volume: '12M', rsi: 65, sector: 'Services', score: 84 },
  ],
  breakout: [
    { symbol: 'BPCL', name: 'BPCL', price: 385.20, pattern: 'Cup & Handle', resistance: 420, support: 360, sector: 'Energy', score: 88 },
    { symbol: 'MARUTI', name: 'Maruti Suzuki', price: 12450.00, pattern: 'Ascending Triangle', resistance: 13500, support: 11800, sector: 'Auto', score: 85 },
    { symbol: 'HCLTECH', name: 'HCL Tech', price: 1450.30, pattern: 'Double Bottom', resistance: 1550, support: 1380, sector: 'IT', score: 82 },
  ],
  dividend: [
    { symbol: 'COALINDIA', name: 'Coal India', divYield: 6.8, price: 485.60, payoutRatio: 85, sector: 'Mining', score: 90 },
    { symbol: 'POWERGRID', name: 'Power Grid Corp', divYield: 5.9, price: 245.80, payoutRatio: 72, sector: 'Power', score: 88 },
    { symbol: 'ONGC', name: 'ONGC', divYield: 5.2, price: 245.30, payoutRatio: 68, sector: 'Energy', score: 85 },
    { symbol: 'GAIL', name: 'GAIL', divYield: 4.8, price: 185.40, payoutRatio: 62, sector: 'Gas', score: 82 },
  ],
};

const recentScans = [
  { time: '10 mins ago', opportunities: 12, category: 'Undervalued' },
  { time: '25 mins ago', opportunities: 8, category: 'Momentum' },
  { time: '1 hour ago', opportunities: 15, category: 'All' },
];

export default function OpportunityScannerPage() {
  const [activeTab, setActiveTab] = useState('undervalued');
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  const toggleWatchlist = (symbol: string) => {
    setWatchlist(prev =>
      prev.includes(symbol)
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Zap className="h-8 w-8 text-amber-400" />
            AI Opportunity Scanner
          </h1>
          <p className="text-muted-foreground mt-1">Real-time market opportunities powered by AI</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search stocks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 w-48"
            />
          </div>
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Scan Now
          </Button>
          <Badge className="bg-green-400/10 text-green-400 animate-pulse">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2" />
            Live
          </Badge>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { label: 'Undervalued Stocks', count: opportunities.undervalued.length, color: 'bg-blue-500', icon: Target },
          { label: 'Momentum Picks', count: opportunities.momentum.length, color: 'bg-green-500', icon: TrendingUp },
          { label: 'Breakout Patterns', count: opportunities.breakout.length, color: 'bg-amber-500', icon: ArrowUpRight },
          { label: 'High Dividend', count: opportunities.dividend.length, color: 'bg-teal-500', icon: Star },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="text-3xl font-bold mt-1">{item.count}</p>
                </div>
                <div className={cn('h-10 w-10 rounded-lg flex items-center justify-center', item.color + '/20')}>
                  <item.icon className={cn('h-5 w-5', item.color.replace('bg-', 'text-'))} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Tabs */}
        <div className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 w-full">
              <TabsTrigger value="undervalued">Undervalued</TabsTrigger>
              <TabsTrigger value="momentum">Momentum</TabsTrigger>
              <TabsTrigger value="breakout">Breakout</TabsTrigger>
              <TabsTrigger value="dividend">Dividend</TabsTrigger>
            </TabsList>

            {/* Undervalued */}
            <TabsContent value="undervalued" className="mt-4">
              <div className="grid gap-4">
                {opportunities.undervalued.map((stock) => (
                  <Card key={stock.symbol} className="hover:border-blue-500/30 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <Link href={`/stock/${stock.symbol}`} className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                            <span className="font-bold text-blue-400">{stock.symbol.charAt(0)}</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{stock.symbol}</span>
                              <Badge variant="outline" className="text-xs">{stock.sector}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{stock.name}</p>
                          </div>
                        </Link>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Price</p>
                            <p className="font-medium">{formatCurrency(stock.price)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Target</p>
                            <p className="font-medium text-green-400">{formatCurrency(stock.target)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Upside</p>
                            <p className="font-bold text-green-400">+{stock.upside}%</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">P/E</p>
                            <p className="font-medium">{stock.pe}</p>
                          </div>
                          <div className="flex flex-col items-center gap-2">
                            <div className={cn(
                              'h-12 w-12 rounded-full flex items-center justify-center text-sm font-bold',
                              stock.score >= 85 ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                            )}>
                              {stock.score}
                            </div>
                            <span className="text-xs text-muted-foreground">AI Score</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleWatchlist(stock.symbol)}
                          >
                            {watchlist.includes(stock.symbol) ? (
                              <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                            ) : (
                              <StarOff className="h-5 w-5" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Momentum */}
            <TabsContent value="momentum" className="mt-4">
              <div className="grid gap-4">
                {opportunities.momentum.map((stock) => (
                  <Card key={stock.symbol} className="hover:border-green-500/30 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <Link href={`/stock/${stock.symbol}`} className="flex items-center gap-4">
                          <div className="h-12 w-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                            <TrendingUp className="h-5 w-5 text-green-400" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold">{stock.symbol}</span>
                              <Badge variant="outline" className="text-xs">{stock.sector}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{stock.name}</p>
                          </div>
                        </Link>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Price</p>
                            <p className="font-medium">{formatCurrency(stock.price)}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">5D Change</p>
                            <p className="font-bold text-green-400">+{stock.change5d}%</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Volume</p>
                            <p className="font-medium">{stock.volume}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">RSI</p>
                            <p className={cn(
                              'font-medium',
                              stock.rsi > 70 ? 'text-red-400' : stock.rsi > 50 ? 'text-green-400' : 'text-amber-400'
                            )}>{stock.rsi}</p>
                          </div>
                          <div className="flex flex-col items-center gap-2">
                            <div className="h-12 w-12 rounded-full bg-green-500/20 flex items-center justify-center text-sm font-bold text-green-400">
                              {stock.score}
                            </div>
                            <span className="text-xs text-muted-foreground">AI Score</span>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toggleWatchlist(stock.symbol)}
                          >
                            {watchlist.includes(stock.symbol) ? (
                              <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                            ) : (
                              <StarOff className="h-5 w-5" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Breakout */}
            <TabsContent value="breakout" className="mt-4">
              <div className="grid md:grid-cols-2 gap-4">
                {opportunities.breakout.map((stock) => (
                  <Card key={stock.symbol} className="hover:border-amber-500/30 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-4">
                        <Link href={`/stock/${stock.symbol}`}>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                              <ArrowUpRight className="h-5 w-5 text-amber-400" />
                            </div>
                            <div>
                              <span className="font-semibold">{stock.symbol}</span>
                              <p className="text-xs text-muted-foreground">{stock.sector}</p>
                            </div>
                          </div>
                        </Link>
                        <Badge className="bg-amber-400/10 text-amber-400">{stock.pattern}</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Price</p>
                          <p className="font-medium">{formatCurrency(stock.price)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Resistance</p>
                          <p className="font-medium text-red-400">{formatCurrency(stock.resistance)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Support</p>
                          <p className="font-medium text-green-400">{formatCurrency(stock.support)}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            'h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold',
                            stock.score >= 85 ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'
                          )}>
                            {stock.score}
                          </div>
                          <span className="text-xs text-muted-foreground">AI Score</span>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => toggleWatchlist(stock.symbol)}>
                          {watchlist.includes(stock.symbol) ? (
                            <>
                              <Star className="h-4 w-4 mr-1 text-amber-400 fill-amber-400" />
                              Watching
                            </>
                          ) : (
                            <>
                              <StarOff className="h-4 w-4 mr-1" />
                              Watch
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Dividend */}
            <TabsContent value="dividend" className="mt-4">
              <div className="grid md:grid-cols-2 gap-4">
                {opportunities.dividend.map((stock) => (
                  <Card key={stock.symbol} className="hover:border-teal-500/30 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <Link href={`/stock/${stock.symbol}`}>
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                              <Star className="h-5 w-5 text-teal-400" />
                            </div>
                            <div>
                              <span className="font-semibold">{stock.symbol}</span>
                              <p className="text-xs text-muted-foreground">{stock.sector}</p>
                            </div>
                          </div>
                        </Link>
                        <Badge className="bg-teal-400/10 text-teal-400">{stock.divYield}% Yield</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Price</p>
                          <p className="font-medium">{formatCurrency(stock.price)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Payout Ratio</p>
                          <p className="font-medium">{stock.payoutRatio}%</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            'h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold',
                            stock.score >= 85 ? 'bg-green-500/20 text-green-400' : 'bg-teal-500/20 text-teal-400'
                          )}>
                            {stock.score}
                          </div>
                          <span className="text-xs text-muted-foreground">AI Score</span>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => toggleWatchlist(stock.symbol)}>
                          {watchlist.includes(stock.symbol) ? (
                            <>
                              <Star className="h-4 w-4 mr-1 text-amber-400 fill-amber-400" />
                              Watching
                            </>
                          ) : (
                            <>
                              <StarOff className="h-4 w-4 mr-1" />
                              Watch
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-blue-500/10 to-teal-400/5 border-blue-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-blue-400" />
                <CardTitle className="text-base">Scanner Settings</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Min Market Cap</span>
                  <span>₹500 Cr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Min Volume</span>
                  <span>100K</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Excluded</span>
                  <span>Penny Stocks</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                <Filter className="h-4 w-4 mr-2" />
                Customize
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <CardTitle className="text-base">Recent Scans</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentScans.map((scan, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium">{scan.category}</p>
                      <p className="text-xs text-muted-foreground">{scan.time}</p>
                    </div>
                    <Badge variant="secondary">{scan.opportunities}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {watchlist.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Your Watchlist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {watchlist.map((symbol) => (
                    <Link key={symbol} href={`/stock/${symbol}`}>
                      <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                        {symbol}
                      </Badge>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
