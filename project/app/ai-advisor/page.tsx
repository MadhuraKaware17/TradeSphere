'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Target, Shield, TrendingUp, MessageCircle, BrainCircuit, Calculator, Lightbulb, Zap, PieChart } from 'lucide-react';

function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('relative h-2 w-full overflow-hidden rounded-full bg-secondary', className)}>
      <div className="h-full bg-primary transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

const quickActions = [
  { icon: Target, label: 'Goal Planning', description: 'Plan your financial goals' },
  { icon: Calculator, label: 'Tax Planning', description: 'Optimize your taxes' },
  { icon: Shield, label: 'Risk Assessment', description: 'Evaluate portfolio risk' },
  { icon: PieChart, label: 'Rebalance', description: 'Optimize allocation' },
];

const aiInsights = [
  { title: 'Diversification Alert', description: 'Your portfolio has 35% in IT sector. Consider reducing.', type: 'warning' },
  { title: 'Rebalancing Opportunity', description: 'TCS has appreciated 18%. Book partial profits.', type: 'opportunity' },
];

export default function AIAdvisorPage() {
  const [chatInput, setChatInput] = useState('');
  const [activeChat, setActiveChat] = useState(false);

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-blue-400" />
            AI Wealth Advisor
          </h1>
          <p className="text-muted-foreground mt-1">Your personal AI-powered financial assistant</p>
        </div>
        <Badge className="bg-amber-400/10 text-amber-400 w-fit">
          <Zap className="h-3 w-3 mr-1" />
          Premium
        </Badge>
      </div>

      {/* Health Scores */}
      <div className="grid md:grid-cols-4 gap-4">
        {[{ title: 'AI Portfolio Score', score: 68, icon: BrainCircuit },
          { title: 'Financial Health', score: 72, icon: Shield },
          { title: 'Risk Score', score: 55, icon: Target },
          { title: 'Investment DNA', score: 75, label: 'Growth', icon: TrendingUp },
        ].map((item, i) => (
          <Card key={i} className={i === 0 ? 'bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20' : ''}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{item.title}</p>
                  <p className="text-2xl font-bold">{item.label || item.score}/100</p>
                </div>
              </div>
              {!item.label && <ProgressBar value={item.score} />}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* AI Chat */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-blue-400" />
              <CardTitle>Chat with AI Copilot</CardTitle>
            </div>
            <CardDescription>Ask about your portfolio, stocks, or investment advice</CardDescription>
          </CardHeader>
          <CardContent>
            {!activeChat ? (
              <div className="text-center py-12">
                <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">Ask me anything</h3>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {['How is my portfolio?', 'Best stocks to buy', 'Tax saving tips'].map((q) => (
                    <Button key={q} variant="outline" size="sm" onClick={() => setChatInput(q)}>
                      {q}
                    </Button>
                  ))}
                </div>
                <div className="relative max-w-md mx-auto">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type your question..."
                    className="w-full h-12 px-4 pr-12 rounded-lg border border-border bg-background focus:border-blue-500 focus:outline-none"
                  />
                  <Button onClick={() => setActiveChat(true)} className="absolute right-1 top-1 h-10 px-4">
                    Send
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl p-4 bg-muted">
                    <p className="text-sm">Hello! I&apos;ve analyzed your portfolio. Your IT allocation is high at 35%. I recommend diversifying into banking or FMCG sectors.</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl p-4 bg-blue-500 text-white">
                    <p className="text-sm">What stocks should I buy?</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {quickActions.map((action) => (
                  <Button key={action.label} variant="outline" className="h-auto py-3 flex-col items-start">
                    <div className="flex items-center gap-2 mb-1">
                      <action.icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{action.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {aiInsights.map((insight, idx) => (
                  <div key={idx} className={cn(
                    'p-3 rounded-lg border',
                    insight.type === 'warning' ? 'bg-amber-400/5 border-amber-400/20' : 'bg-green-400/5 border-green-400/20'
                  )}>
                    <p className="font-medium text-sm">{insight.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{insight.description}</p>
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
