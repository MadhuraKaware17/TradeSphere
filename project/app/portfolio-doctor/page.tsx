'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Activity, AlertTriangle, CheckCircle, XCircle, TrendingUp, TrendingDown,
  PieChart, Shield, Target, Sparkles, RefreshCw, ArrowRight, Zap
} from 'lucide-react';

function HealthBar({ value, label, color }: { value: number; label: string; color: string }) {
  const getScoreColor = (v: number) => {
    if (v >= 80) return 'text-green-400';
    if (v >= 60) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className={cn('font-bold', getScoreColor(value))}>{value}/100</span>
      </div>
      <div className="h-2 w-full rounded-full bg-secondary">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

const portfolioAnalysis = {
  overallScore: 68,
  metrics: [
    { label: 'Diversification', score: 45, color: '#EF4444', status: 'poor' },
    { label: 'Risk Management', score: 72, color: '#F59E0B', status: 'moderate' },
    { label: 'Sector Balance', score: 55, color: '#F59E0B', status: 'moderate' },
    { label: 'Risk-Return Ratio', score: 78, color: '#10B981', status: 'good' },
    { label: 'Liquidity', score: 85, color: '#10B981', status: 'good' },
    { label: 'Volatility', score: 62, color: '#F59E0B', status: 'moderate' },
  ],
  issues: [
    {
      severity: 'high',
      title: 'IT Sector Overexposure',
      description: 'IT stocks form 35% of your portfolio. Recommended: 20-25%.',
      recommendation: 'Reduce IT holdings by 10% and reallocate to FMCG or Healthcare.',
      stocks: ['INFY', 'TCS'],
    },
    {
      severity: 'medium',
      title: 'Missing Defensive Allocation',
      description: 'No FMCG or Pharma stocks. These provide stability during volatility.',
      recommendation: 'Add HUL or ITC for FMCG exposure, Sun Pharma for Pharma.',
      stocks: [],
    },
    {
      severity: 'low',
      title: 'Dividend Yield Below Optimal',
      description: 'Current yield: 1.2%. Benchmark for income portfolios: 2-3%.',
      recommendation: 'Consider high-dividend stocks like Coal India, ONGC.',
      stocks: [],
    },
  ],
  strengths: [
    'Strong banking sector allocation with quality stocks',
    'Good mix of large and mid-cap stocks',
    'Adequate cash reserves for opportunities',
    'Low debt exposure in equity holdings',
  ],
};

const rebalancingSuggestions = [
  { action: 'sell', symbol: 'INFY', amount: 50000, reason: 'Reduce IT exposure' },
  { action: 'buy', symbol: 'HUL', amount: 30000, reason: 'Add FMCG stability' },
  { action: 'buy', symbol: 'SUNPHARMA', amount: 20000, reason: 'Diversify sectors' },
];

export default function PortfolioDoctorPage() {
  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN')}`;

  const getOverallStatus = (score: number) => {
    if (score >= 80) return { label: 'Excellent', color: 'text-green-400', bg: 'bg-green-400/10' };
    if (score >= 60) return { label: 'Good', color: 'text-amber-400', bg: 'bg-amber-400/10' };
    return { label: 'Needs Attention', color: 'text-red-400', bg: 'bg-red-400/10' };
  };

  const status = getOverallStatus(portfolioAnalysis.overallScore);

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Activity className="h-8 w-8 text-blue-400" />
            AI Portfolio Doctor
          </h1>
          <p className="text-muted-foreground mt-1">Comprehensive health analysis of your investments</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Reanalyze
          </Button>
          <Badge className={status.bg}>
            <Sparkles className="h-3 w-3 mr-1" />
            AI Powered
          </Badge>
        </div>
      </div>

      {/* Overall Score */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="md:col-span-2 bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-500/30">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Portfolio Health Score</p>
                <div className="flex items-baseline gap-4 mt-2">
                  <span className="text-5xl font-bold">{portfolioAnalysis.overallScore}</span>
                  <span className={cn('text-lg font-medium', status.color)}>/100</span>
                </div>
                <Badge className={cn('mt-3', status.bg, status.color)}>{status.label}</Badge>
              </div>
              <div className="relative w-32 h-32">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  <circle
                    cx="50" cy="50" r="40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-muted/20"
                  />
                  <circle
                    cx="50" cy="50" r="40"
                    fill="none"
                    stroke="url(#scoreGradient)"
                    strokeWidth="8"
                    strokeDasharray={`${portfolioAnalysis.overallScore * 2.51} 251`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-red-400/20 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{portfolioAnalysis.issues.length}</p>
                <p className="text-sm text-muted-foreground">Issues Found</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-400/20 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{portfolioAnalysis.strengths.length}</p>
                <p className="text-sm text-muted-foreground">Strengths</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChart className="h-5 w-5" />
            Health Metrics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioAnalysis.metrics.map((metric) => (
              <div key={metric.label} className="p-4 rounded-lg bg-muted/30">
                <HealthBar value={metric.score} label={metric.label} color={metric.color} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Issues & Recommendations */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-400">
              <AlertTriangle className="h-5 w-5" />
              Issues Detected
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {portfolioAnalysis.issues.map((issue, idx) => (
                <div
                  key={idx}
                  className={cn(
                    'p-4 rounded-lg border',
                    issue.severity === 'high' && 'border-red-500/30 bg-red-400/5',
                    issue.severity === 'medium' && 'border-amber-500/30 bg-amber-400/5',
                    issue.severity === 'low' && 'border-blue-500/30 bg-blue-400/5'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      'mt-0.5',
                      issue.severity === 'high' && 'text-red-400',
                      issue.severity === 'medium' && 'text-amber-400',
                      issue.severity === 'low' && 'text-blue-400'
                    )}>
                      {issue.severity === 'high' ? (
                        <XCircle className="h-5 w-5" />
                      ) : (
                        <AlertTriangle className="h-5 w-5" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium">{issue.title}</span>
                        <Badge variant="outline" className={cn(
                          'text-xs',
                          issue.severity === 'high' && 'border-red-500/50 text-red-400',
                          issue.severity === 'medium' && 'border-amber-500/50 text-amber-400',
                          issue.severity === 'low' && 'border-blue-500/50 text-blue-400'
                        )}>
                          {issue.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                      <p className="text-sm font-medium">{issue.recommendation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-400">
              <CheckCircle className="h-5 w-5" />
              Portfolio Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {portfolioAnalysis.strengths.map((strength, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-green-400/5">
                  <CheckCircle className="h-5 w-5 text-green-400 mt-0.5" />
                  <p className="text-sm">{strength}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rebalancing Suggestions */}
      <Card className="bg-gradient-to-br from-blue-500/10 to-teal-400/5 border-blue-500/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-400" />
              AI Rebalancing Recommendations
            </CardTitle>
            <Badge className="bg-blue-400/10 text-blue-400">Optimized</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {rebalancingSuggestions.map((suggestion, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 rounded-lg bg-background/50"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'h-10 w-10 rounded-lg flex items-center justify-center',
                    suggestion.action === 'sell' ? 'bg-red-400/20' : 'bg-green-400/20'
                  )}>
                    {suggestion.action === 'sell' ? (
                      <TrendingDown className="h-5 w-5 text-red-400" />
                    ) : (
                      <TrendingUp className="h-5 w-5 text-green-400" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge variant={suggestion.action === 'sell' ? 'destructive' : 'default'}>
                        {suggestion.action.toUpperCase()}
                      </Badge>
                      <span className="font-medium">{suggestion.symbol}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{suggestion.reason}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatCurrency(suggestion.amount)}</p>
                  <Button size="sm" variant="outline" className="mt-2">
                    Execute
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Auto-Rebalance Portfolio
            </Button>
            <Button variant="outline">
              Customize Suggestions
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
