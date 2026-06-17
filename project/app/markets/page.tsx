'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, TrendingUp, TrendingDown, Star } from 'lucide-react';

const stocks = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2984.50, change: 1.25, sector: 'Energy' },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 4156.80, change: 0.82, sector: 'IT' },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1754.65, change: 0.70, sector: 'Banking' },
  { symbol: 'INFY', name: 'Infosys', price: 1582.40, change: 0.45, sector: 'IT' },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', price: 978.50, change: 1.36, sector: 'Auto' },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1218.35, change: 1.04, sector: 'Banking' },
  { symbol: 'WIPRO', name: 'Wipro', price: 456.80, change: 0.98, sector: 'IT' },
  { symbol: 'SBIN', name: 'State Bank of India', price: 825.40, change: 0.88, sector: 'Banking' },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1685.25, change: 0.39, sector: 'Telecom' },
  { symbol: 'TATASTEEL', name: 'Tata Steel', price: 148.65, change: 1.95, sector: 'Metals' },
];

export default function MarketsPage() {
  const [search, setSearch] = useState('');

  const filteredStocks = stocks.filter(s =>
    s.symbol.toLowerCase().includes(search.toLowerCase()) ||
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Markets</h1>
          <p className="text-muted-foreground">Explore stocks and track performance</p>
        </div>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search stocks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Top Gainers/Losers */}
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <h3 className="font-semibold">Top Gainers</h3>
            </div>
            <div className="space-y-3">
              {[...stocks].sort((a, b) => b.change - a.change).slice(0, 5).map((s) => (
                <Link key={s.symbol} href={`/stock/${s.symbol}`} className="flex items-center justify-between text-sm hover:text-primary">
                  <span>{s.symbol}</span>
                  <span className="mono text-green-400">+{s.change}%</span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingDown className="h-5 w-5 text-red-400" />
              <h3 className="font-semibold">Top Losers</h3>
            </div>
            <div className="space-y-3">
              {[...stocks].sort((a, b) => a.change - b.change).slice(0, 5).map((s) => (
                <Link key={s.symbol} href={`/stock/${s.symbol}`} className="flex items-center justify-between text-sm hover:text-primary">
                  <span>{s.symbol}</span>
                  <span className="mono text-red-400">{s.change > 0 ? '+' : ''}{s.change}%</span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* All Stocks */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredStocks.map((stock) => (
          <Link key={stock.symbol} href={`/stock/${stock.symbol}`}>
            <Card className="hover:border-blue-500/30 transition-colors">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                      <span className="text-sm font-bold">{stock.symbol.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold">{stock.symbol}</p>
                      <p className="text-xs text-muted-foreground">{stock.name}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Star className="h-4 w-4" />
                  </Button>
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="mono text-lg font-bold">{stock.price.toLocaleString()}</p>
                    <Badge variant="outline" className="text-xs">{stock.sector}</Badge>
                  </div>
                  <p className={cn('mono text-sm', stock.change >= 0 ? 'text-green-400' : 'text-red-400')}>
                    {stock.change >= 0 ? '+' : ''}{stock.change}%
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
