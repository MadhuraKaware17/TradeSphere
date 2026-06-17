'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import {
  TrendingUp, TrendingDown, Star, Bell, Share2, ArrowUpRight, ArrowDownRight,
  BarChart3, LineChart, PieChart, Globe
} from 'lucide-react';

const stocksData: Record<string, { name: string; price: number; change: number; sector: string; pe: number; marketCap: number; description: string }> = {
  'RELIANCE': { name: 'Reliance Industries Ltd.', price: 2984.50, change: 1.25, sector: 'Energy', pe: 26.85, marketCap: 1985000, description: 'Reliance Industries is India\'s largest private sector corporation.' },
  'TCS': { name: 'Tata Consultancy Services Ltd.', price: 4156.80, change: 0.82, sector: 'IT Services', pe: 33.50, marketCap: 1520000, description: 'TCS is a global IT services and consulting company.' },
  'HDFCBANK': { name: 'HDFC Bank Ltd.', price: 1754.65, change: 0.70, sector: 'Banking', pe: 19.80, marketCap: 1320000, description: 'HDFC Bank is one of India\'s leading private sector banks.' },
  'INFY': { name: 'Infosys Ltd.', price: 1582.40, change: 0.45, sector: 'IT Services', pe: 28.20, marketCap: 652000, description: 'Infosys is a global leader in technology services and consulting.' },
  'TATAMOTORS': { name: 'Tata Motors Ltd.', price: 978.50, change: 1.36, sector: 'Automobile', pe: 8.50, marketCap: 358000, description: 'Tata Motors is India\'s largest automotive company.' },
  'ICICIBANK': { name: 'ICICI Bank Ltd.', price: 1218.35, change: 1.04, sector: 'Banking', pe: 18.50, marketCap: 848000, description: 'ICICI Bank offers a wide range of banking products and services.' },
};

function generateChartData(basePrice: number, days: number) {
  const data = [];
  let currentPrice = basePrice;
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const volatility = basePrice * 0.02;
    const direction = Math.random() > 0.48 ? 1 : -1;
    const change = Math.random() * volatility * direction;
    const open = currentPrice;
    const close = currentPrice + change;
    const high = Math.max(open, close) + Math.random() * volatility * 0.5;
    const low = Math.min(open, close) - Math.random() * volatility * 0.5;
    data.push({ date: date.toISOString().split('T')[0], open, high, low, close, volume: Math.floor(Math.random() * 5000000) + 1000000 });
    currentPrice = close;
  }
  return data;
}

export default function StockDetailsPage() {
  const params = useParams();
  const symbol = (params.symbol as string)?.toUpperCase() || 'RELIANCE';
  const stock = stocksData[symbol] || stocksData['RELIANCE'];
  const isPositive = stock.change >= 0;
  const chartData = useMemo(() => generateChartData(stock.price, 30), [stock.price]);

  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/markets" className="hover:text-foreground">Markets</Link>
        <span>/</span>
        <span className="text-foreground font-medium">{symbol}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center">
            <span className="text-2xl font-bold">{symbol.charAt(0)}</span>
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl md:text-3xl font-bold">{symbol}</h1>
              <Badge variant="outline">NSE</Badge>
            </div>
            <p className="text-muted-foreground">{stock.name}</p>
            <p className="text-sm text-muted-foreground mt-1">{stock.sector}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon"><Star className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon"><Bell className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon"><Share2 className="h-4 w-4" /></Button>
        </div>
      </div>

      {/* Price */}
      <Card className="bg-gradient-to-r from-background via-muted/30 to-background">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-4xl md:text-5xl font-bold mono">{formatCurrency(stock.price)}</span>
                <Badge className={isPositive ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}>
                  {isPositive ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                  {isPositive ? '+' : ''}{stock.change}%
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">Buy</Button>
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white">Sell</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Chart & Details */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardContent className="p-4">
              <StockChart data={chartData} />
            </CardContent>
          </Card>

          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="financials">Financials</TabsTrigger>
              <TabsTrigger value="ai">AI Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-4">
              <Card>
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div><p className="text-muted-foreground">P/E Ratio</p><p className="mono font-medium">{stock.pe}</p></div>
                    <div><p className="text-muted-foreground">Market Cap</p><p className="mono font-medium">₹{stock.marketCap.toLocaleString()} Cr</p></div>
                    <div><p className="text-muted-foreground">Sector</p><p className="font-medium">{stock.sector}</p></div>
                  </div>
                  <Separator className="my-4" />
                  <p className="text-sm text-muted-foreground">{stock.description}</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="financials" className="mt-4">
              <Card><CardContent className="p-6 text-center text-muted-foreground">Financial statements coming soon...</CardContent></Card>
            </TabsContent>

            <TabsContent value="ai" className="mt-4">
              <Card className="bg-gradient-to-br from-blue-500/5 to-teal-400/5 border-blue-500/20">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-400" />
                    <CardTitle>AI Analysis</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium">Recommendation</span>
                    <Badge className="bg-green-400/10 text-green-400">BUY</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Based on AI analysis, {symbol} shows strong fundamentals. Technical indicators suggest bullish momentum. Consider accumulating on dips.
                  </p>
                  <div className="flex items-center gap-4 mt-4 text-sm">
                    <span className="text-muted-foreground">Confidence:</span>
                    <div className="h-2 w-20 rounded-full bg-secondary">
                      <div className="h-full bg-blue-400 rounded-full" style={{ width: '78%' }} />
                    </div>
                    <span className="mono">78%</span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Trade Panel */}
        <div>
          <Card className="sticky top-20">
            <CardHeader className="pb-2">
              <CardTitle>Quick Trade</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <Button className="bg-green-600 hover:bg-green-700">Buy</Button>
                <Button className="bg-red-600 hover:bg-red-700">Sell</Button>
              </div>
              <Separator className="my-4" />
              <div className="space-y-4">
                <div>
                  <Label>Quantity</Label>
                  <Input type="number" defaultValue={1} className="mt-2" />
                </div>
                <Separator />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Price</span><span className="mono">{formatCurrency(stock.price)}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Order Value</span><span className="mono">{formatCurrency(stock.price)}</span></div>
                </div>
                <Button className="w-full mt-2">Place Order</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StockChart({ data }: { data: Array<{ date: string; open: number; high: number; low: number; close: number; volume: number }> }) {
  const width = 800;
  const height = 300;
  const padding = 40;
  const prices = data.flatMap(d => [d.high, d.low]);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const priceRange = maxPrice - minPrice;

  const scaleY = (price: number) => height - padding - ((price - minPrice) / priceRange) * (height - 2 * padding);
  const scaleX = (index: number) => padding + (index / (data.length - 1)) * (width - 2 * padding);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      {data.map((candle, i) => {
        const x = scaleX(i);
        const isGreen = candle.close >= candle.open;
        const color = isGreen ? '#22c55e' : '#ef4444';
        const bodyTop = scaleY(Math.max(candle.open, candle.close));
        const bodyBottom = scaleY(Math.min(candle.open, candle.close));
        const bodyHeight = Math.max(1, bodyBottom - bodyTop);
        return (
          <g key={candle.date}>
            <line x1={x} y1={scaleY(candle.high)} x2={x} y2={scaleY(candle.low)} stroke={color} strokeWidth="1" />
            <rect x={x - 3} y={bodyTop} width="6" height={bodyHeight} fill={color} />
          </g>
        );
      })}
    </svg>
  );
}
