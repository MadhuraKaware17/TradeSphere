'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  TrendingUp,
  TrendingDown,
  Search,
  Bell,
  Menu,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Target,
  Shield,
  Wallet,
  PieChart,
  MessageCircle,
  BrainCircuit,
  BarChart3,
  Download,
  Play,
  ArrowRight,
  Globe,
} from 'lucide-react';

// Mock data
const marketIndices = [
  { name: 'NIFTY 50', value: 24835.35, change: 142.60, change_percent: 0.58 },
  { name: 'SENSEX', value: 81376.50, change: 382.25, change_percent: 0.47 },
  { name: 'NIFTY BANK', value: 51024.80, change: 318.50, change_percent: 0.63 },
  { name: 'NIFTY IT', value: 42156.75, change: -85.30, change_percent: -0.20 },
];

const trendingStocks = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2984.50, change: 1.25 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', price: 4156.80, change: 0.82 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1754.65, change: 0.70 },
  { symbol: 'INFY', name: 'Infosys', price: 1582.40, change: 0.45 },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', price: 978.50, change: 1.36 },
  { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1218.35, change: 1.04 },
];

const aiFeatures = [
  { icon: BrainCircuit, title: 'AI Wealth Copilot', desc: 'Personal investment advisor' },
  { icon: Target, title: 'Portfolio Health', desc: 'Real-time portfolio scoring' },
  { icon: Shield, title: 'Risk Analysis', desc: 'Advanced risk management' },
  { icon: MessageCircle, title: 'AI Chatbot', desc: 'Natural language interface' },
];

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">TradeSphere AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">Dashboard</Link>
            <Link href="/markets" className="text-sm text-muted-foreground hover:text-foreground">Markets</Link>
            <Link href="/portfolio" className="text-sm text-muted-foreground hover:text-foreground">Portfolio</Link>
            <Link href="/ai-advisor" className="text-sm text-muted-foreground hover:text-foreground">AI Advisor</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard">Login</Link>
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-blue-500 to-teal-400 text-white">
              Open Account
            </Button>
          </div>
        </div>
      </header>

      {/* Market Ticker */}
      <div className="border-b border-border bg-muted/30 py-2 overflow-hidden">
        <div className="ticker-scroll flex whitespace-nowrap">
          {[...marketIndices, ...marketIndices].map((index, i) => (
            <span key={i} className="inline-flex items-center gap-4 px-4 text-sm">
              <span className="font-medium">{index.name}</span>
              <span className="mono font-semibold">{index.value.toLocaleString()}</span>
              <span className={cn('mono', index.change >= 0 ? 'text-green-400' : 'text-red-400')}>
                {index.change >= 0 ? '+' : ''}{index.change_percent.toFixed(2)}%
              </span>
              <span className="text-border">|</span>
            </span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 mb-4">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Powered Platform
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Invest Smarter with{' '}
                <span className="gradient-text">TradeSphere AI</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                India&apos;s most advanced trading platform with AI-powered insights, real-time data, and personalized wealth strategies.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-teal-400 text-white h-12 px-8">
                  Open Free Account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Demo
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div>
                  <p className="text-2xl md:text-3xl font-bold">50L+</p>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold">\u20B985,000 Cr</p>
                  <p className="text-sm text-muted-foreground">Assets Managed</p>
                </div>
                <div>
                  <p className="text-2xl md:text-3xl font-bold">4.8</p>
                  <p className="text-sm text-muted-foreground">App Rating</p>
                </div>
              </div>
            </div>

            {/* Market Summary Card */}
            <div className="hidden lg:block">
              <Card className="glass-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Market Overview</CardTitle>
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                      </span>
                      Market Open
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {marketIndices.slice(0, 4).map((index) => (
                      <div key={index.name} className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground">{index.name}</p>
                        <p className="mono text-lg font-semibold">{index.value.toLocaleString()}</p>
                        <p className={cn('mono text-sm', index.change >= 0 ? 'text-green-400' : 'text-red-400')}>
                          {index.change >= 0 ? '+' : ''}{index.change_percent.toFixed(2)}%
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Stocks */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Trending Stocks</h2>
              <p className="text-muted-foreground">Most active stocks today</p>
            </div>
            <Button variant="ghost" className="text-blue-400" asChild>
              <Link href="/markets">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingStocks.map((stock) => (
              <Card key={stock.symbol} className="hover:border-blue-500/30 transition-colors">
                <CardContent className="p-4">
                  <Link href={`/stock/${stock.symbol}`} className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                      <span className="text-lg font-bold text-muted-foreground">{stock.symbol.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold">{stock.symbol}</p>
                          <p className="text-xs text-muted-foreground">{stock.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="mono font-medium">{stock.price.toLocaleString()}</p>
                          <p className={cn('mono text-sm', stock.change >= 0 ? 'text-green-400' : 'text-red-400')}>
                            {stock.change >= 0 ? '+' : ''}{stock.change}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-blue-500/10 text-blue-400 mb-4">
              Powered by AI
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Intelligence at Your Fingertips
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Advanced AI technologies working 24/7 to help you make smarter investment decisions
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiFeatures.map((feature) => (
              <Card key={feature.title} className="hover:border-blue-500/30 transition-colors">
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-blue-400" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-500/5 to-teal-400/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Your Investment Journey</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Join over 50 lakh investors who trust TradeSphere AI for their wealth management
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-teal-400 text-white h-14 px-12 text-lg">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="flex justify-center gap-8 mt-8 text-sm text-muted-foreground">
            <span>Zero Account Charges</span>
            <span>\u20B90 Brokerage</span>
            <span>Instant Account</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">TradeSphere AI</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/about">About</Link>
              <Link href="/help">Help</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </div>
            <p className="text-sm text-muted-foreground">
              \u00A9 2026 TradeSphere AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
