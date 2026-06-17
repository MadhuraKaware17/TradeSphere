'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Sparkles, Send, User, Bot, TrendingUp, TrendingDown, AlertCircle,
  Target, PieChart, BarChart3, LineChart, Wallet, HelpCircle,
  Lightbulb, Zap, RefreshCw, ThumbsUp, ThumbsDown, Copy
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: {
    type?: 'text' | 'analysis' | 'recommendation' | 'alert';
    confidence?: number;
    stocks?: string[];
  };
}

const suggestedQuestions = [
  'How is my portfolio performing today?',
  'What stocks should I buy for long-term?',
  'Analyze my risk exposure',
  'Suggest portfolio diversification',
  'Explain current market trends',
  'Best tax-saving investments?',
];

const aiResponses: Record<string, string> = {
  'How is my portfolio performing today?': `Based on real-time analysis:

**Portfolio Performance Today**
- Total Value: ₹9,70,000
- Day's P&L: +₹12,450 (+1.3%)
- Outperforming NIFTY by 0.4%

**Top Performers:**
1. TCS: +2.1% (Strong IT sector momentum)
2. HDFC Bank: +1.8% (Banking rally)

**Underperformers:**
1. Reliance: -0.3% (Crude oil volatility)

Your portfolio health score is 78/100. Would you like specific recommendations?`,

  'What stocks should I buy for long-term?': `Based on your investment DNA (Growth-oriented) and risk profile, here are my recommendations:

**Large Cap (Low Risk)**
1. **HDFC Bank** - Strong fundamentals, consistent growth
   - Target: ₹1,950 (12% upside)
   - P/E: 19.2, ROE: 16.5%

**Mid Cap (Moderate Risk)**
2. **Tata Motors** - EV transition story
   - Target: ₹1,100 (15% upside)
   - JLR recovery driving growth

**Thematic Plays**
3. **IRCTC** - Monopoly business model
   - Target: ₹950 (10% upside)

**Suggested Allocation:** 60% Large Cap, 30% Mid Cap, 10% Cash

Shall I explain any of these in detail?`,

  'Analyze my risk exposure': `**Risk Analysis Report**

**Portfolio Risk Score: 55/100 (Moderate)**

**Sector Concentration Risk:**
- IT: 35% (High - reduces to 25% recommended)
- Banking: 30% (Balanced)
- Energy: 20% (Balanced)

**Key Risk Factors:**
1. ⚠️ IT sector over-reliance
2. ⚠️ No international diversification
3. ✅ Good debt-to-equity ratio
4. ⚠️ Missing defensive sectors (FMCG, Pharma)

**Risk Mitigation Suggestions:**
1. Add FMCG exposure (HUL/ITC)
2. Consider Nifty BEES for index stability
3. Maintain 10% in liquid funds

Act on 2+ suggestions to reduce risk score to 45.`,

  'Suggest portfolio diversification': `**Diversification Strategy**

Your current allocation:
IT: 35% | Banking: 30% | Energy: 20% | Others: 15%

**Recommended Allocation:**
IT: 25% | Banking: 25% | FMCG: 15% | Pharma: 10% | Auto: 10% | Debt: 15%

**Actionable Steps:**

1. **Reduce IT** (Sell ₹50K from Infosys)
   - Book profits after 18% gain

2. **Add FMCG** (₹50K in HUL)
   - Defensive play, stable returns

3. **Add Pharma** (₹30K in Sun Pharma)
   - Sector rotation opportunity

4. **Add Debt Fund** (₹40K)
   - Stability anchor

Expected Impact: Risk score ↓ from 55 to 42
Expected Returns: Stable but potentially lower in bull runs`,

  'default': `I understand you're asking about your investments. Let me analyze your portfolio and market conditions to provide personalized insights.

Based on your profile:
- Investment DNA: Growth-oriented
- Risk Tolerance: Moderate
- Investment Horizon: 5+ years

I can help you with:
1. Portfolio analysis and optimization
2. Stock research and recommendations
3. Market intelligence and trends
4. Risk assessment and mitigation
5. Goal-based planning

What specific aspect would you like to explore?`
};

export default function AICopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your AI Wealth Copilot. I have access to your portfolio, market data, and financial goals. How can I help you today?",
      timestamp: new Date(),
      metadata: { type: 'text' }
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responseKey = suggestedQuestions.find(q =>
        messageText.toLowerCase().includes(q.toLowerCase().split('?')[0])
      ) || 'default';

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponses[responseKey] || aiResponses['default'],
        timestamp: new Date(),
        metadata: {
          type: 'analysis',
          confidence: 85,
          stocks: ['TCS', 'HDFCBANK', 'RELIANCE']
        }
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-6 h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-blue-400" />
            AI Wealth Copilot
          </h1>
          <p className="text-muted-foreground">Your personal AI-powered financial assistant</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-400/10 text-green-400">
            <Zap className="h-3 w-3 mr-1" />
            Online
          </Badge>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            New Chat
          </Button>
        </div>
      </div>

      {/* Chat Container */}
      <div className="grid lg:grid-cols-4 gap-4 flex-1 min-h-0">
        {/* Chat Area */}
        <Card className="lg:col-span-3 flex flex-col">
          <CardContent className="flex-1 flex flex-col p-4 min-h-0">
            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-2">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex gap-3',
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.role === 'assistant' && (
                    <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-blue-400" />
                    </div>
                  )}
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl p-4',
                      message.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-muted'
                    )}
                  >
                    <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                    {message.role === 'assistant' && message.metadata && (
                      <div className="mt-3 pt-3 border-t border-border/50 flex items-center gap-4">
                        <span className="text-xs text-muted-foreground">
                          Confidence: {message.metadata.confidence}%
                        </span>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ThumbsUp className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <ThumbsDown className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  {message.role === 'user' && (
                    <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <User className="h-4 w-4 text-green-400" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-blue-400" />
                  </div>
                  <div className="bg-muted rounded-2xl p-4">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="mt-4 flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your portfolio, stocks, or investment advice..."
                className="flex-1"
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button onClick={() => handleSend()} disabled={!input.trim() || isTyping}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sidebar */}
        <div className="space-y-4 overflow-y-auto">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Quick Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {suggestedQuestions.slice(0, 4).map((question) => (
                  <Button
                    key={question}
                    variant="ghost"
                    className="w-full justify-start text-left h-auto py-2 px-3"
                    onClick={() => handleSend(question)}
                  >
                    <HelpCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="text-xs">{question}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI Capabilities */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                I Can Help With
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { icon: PieChart, label: 'Portfolio' },
                  { icon: Target, label: 'Goals' },
                  { icon: TrendingUp, label: 'Markets' },
                  { icon: AlertCircle, label: 'Risk' },
                  { icon: BarChart3, label: 'Analysis' },
                  { icon: Wallet, label: 'Planning' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 p-2 rounded-lg bg-muted/50 text-xs"
                  >
                    <item.icon className="h-3 w-3 text-muted-foreground" />
                    {item.label}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Context Info */}
          <Card className="bg-gradient-to-br from-blue-500/10 to-teal-400/5 border-blue-500/20">
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">
                <strong className="text-foreground">Context:</strong> AI has access to your portfolio, holdings, goals, and real-time market data for personalized advice.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
