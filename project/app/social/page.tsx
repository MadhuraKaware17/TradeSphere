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
  Users, MessageCircle, Heart, Share2, TrendingUp, TrendingDown,
  Sparkles, Star, Eye, Clock, ChevronRight, Send, Bookmark, MoreHorizontal
} from 'lucide-react';

const posts = [
  {
    id: 1,
    author: 'MarketMaster',
    authorId: 'usr1',
    avatar: 'MM',
    verified: true,
    followers: 12500,
    content: 'Reliance is showing a classic cup and handle pattern on the weekly chart. Target: ₹3,200 in the next 3-4 months. Key support at ₹2,750. What are your thoughts?',
    type: 'analysis',
    symbols: ['RELIANCE'],
    likes: 234,
    comments: 45,
    views: 1500,
    time: '2h ago',
    liked: false,
    bookmarked: false,
  },
  {
    id: 2,
    author: 'TechnicalTrader',
    authorId: 'usr2',
    avatar: 'TT',
    verified: true,
    followers: 8500,
    content: 'Bank Nifty broke the crucial support of 51000. Now looking to test 49500-49000 levels in the coming sessions. Keep stops tight!',
    type: 'idea',
    symbols: ['BANKNIFTY'],
    likes: 189,
    comments: 32,
    views: 890,
    time: '4h ago',
    liked: true,
    bookmarked: false,
  },
  {
    id: 3,
    author: 'ValueInvestor',
    authorId: 'usr3',
    avatar: 'VI',
    verified: false,
    followers: 3200,
    content: 'Question for the community: What metrics do you use to identify undervalued stocks? I primarily look at P/E compared to industry average and PEG ratio. Open to learning from others!',
    type: 'question',
    symbols: [],
    likes: 78,
    comments: 56,
    views: 450,
    time: '6h ago',
    liked: false,
    bookmarked: true,
  },
  {
    id: 4,
    author: 'SwingTrader',
    authorId: 'usr4',
    avatar: 'ST',
    verified: true,
    followers: 6700,
    content: 'TCS earnings coming up next week. Historical performance shows +2-3% movement post earnings on beating estimates. My view: Bullish if it sustains above ₹4,200. NFA!',
    type: 'analysis',
    symbols: ['TCS'],
    likes: 145,
    comments: 28,
    views: 720,
    time: '8h ago',
    liked: false,
    bookmarked: false,
  },
];

const topInvestors = [
  { id: 1, name: 'WealthBuilder', avatar: 'WB', followers: 25000, returns: 34.2, accuracy: 78 },
  { id: 2, name: 'TechAnalyst', avatar: 'TA', followers: 18500, returns: 28.5, accuracy: 72 },
  { id: 3, name: 'ValueSeeker', avatar: 'VS', followers: 12000, returns: 45.8, accuracy: 85 },
];

const trendingTopics = [
  { topic: 'Nifty 50', posts: 1250, trend: 'up' },
  { topic: 'Banking Sector', posts: 890, trend: 'down' },
  { topic: 'IT Stocks', posts: 750, trend: 'up' },
  { topic: 'Reliance Q4', posts: 450, trend: 'up' },
];

export default function SocialPage() {
  const [activeTab, setActiveTab] = useState('feed');
  const [newPost, setNewPost] = useState('');

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Users className="h-8 w-8 text-blue-400" />
            Community
          </h1>
          <p className="text-muted-foreground mt-1">Connect, share ideas, and learn from top investors</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Sparkles className="h-4 w-4 mr-2" />
          Create Post
        </Button>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Feed */}
        <div className="lg:col-span-3">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="feed">Feed</TabsTrigger>
              <TabsTrigger value="analysis">Analysis</TabsTrigger>
              <TabsTrigger value="questions">Questions</TabsTrigger>
              <TabsTrigger value="following">Following</TabsTrigger>
            </TabsList>

            {/* New Post */}
            <TabsContent value={activeTab} className="mt-4">
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-500/20 text-blue-400">YU</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Input
                        placeholder="Share your market insight..."
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        className="mb-2"
                      />
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <TrendingUp className="h-4 w-4 mr-1" />
                            Analysis
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Question
                          </Button>
                        </div>
                        <Button size="sm" disabled={!newPost.trim()}>
                          <Send className="h-4 w-4 mr-1" />
                          Post
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Posts */}
              <div className="space-y-4">
                {posts.map((post) => (
                  <Card key={post.id} className="hover:border-blue-500/30 transition-colors">
                    <CardContent className="p-4">
                      {/* Author */}
                      <div className="flex items-start justify-between mb-3">
                        <Link href={`/user/${post.authorId}`}>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback className="bg-blue-500/20 text-blue-400">{post.avatar}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{post.author}</span>
                                {post.verified && (
                                  <Badge className="bg-blue-500/20 text-blue-400 text-xs py-0">
                                    <Star className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-muted-foreground">{post.followers.toLocaleString()} followers</p>
                            </div>
                          </div>
                        </Link>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">{post.type}</Badge>
                          <span className="text-xs text-muted-foreground">{post.time}</span>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-sm mb-3">{post.content}</p>

                      {/* Symbols */}
                      {post.symbols.length > 0 && (
                        <div className="flex gap-2 mb-3">
                          {post.symbols.map((symbol) => (
                            <Link key={symbol} href={`/stock/${symbol}`}>
                              <Badge variant="secondary" className="cursor-pointer hover:bg-muted">
                                {symbol}
                              </Badge>
                            </Link>
                          ))}
                        </div>
                      )}

                      <Separator className="my-3" />

                      {/* Actions */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm" className={cn(post.liked && 'text-red-400')}>
                            <Heart className={cn('h-4 w-4 mr-1', post.liked && 'fill-red-400')} />
                            {post.likes}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            {post.comments}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share2 className="h-4 w-4 mr-1" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Eye className="h-3 w-3 mr-1" />
                            {post.views}
                          </span>
                          <Button variant="ghost" size="sm" className={cn(post.bookmarked && 'text-blue-400')}>
                            <Bookmark className={cn('h-4 w-4', post.bookmarked && 'fill-blue-400')} />
                          </Button>
                        </div>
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
          {/* Top Investors */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Top Investors</CardTitle>
                <Link href="/copy-trading">
                  <Button variant="ghost" size="sm">
                    View All
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topInvestors.map((investor) => (
                  <div key={investor.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-amber-500/20 text-amber-400">{investor.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{investor.name}</p>
                        <p className="text-xs text-muted-foreground">{investor.followers.toLocaleString()} followers</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-green-400">+{investor.returns}%</p>
                      <p className="text-xs text-muted-foreground">{investor.accuracy}% accuracy</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Trending Topics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {trendingTopics.map((topic) => (
                  <div key={topic.topic} className="flex items-center justify-between">
                    <span className="text-sm">{topic.topic}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{topic.posts} posts</span>
                      {topic.trend === 'up' ? (
                        <TrendingUp className="h-3 w-3 text-green-400" />
                      ) : (
                        <TrendingDown className="h-3 w-3 text-red-400" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Community Stats */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Community Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">45K</p>
                  <p className="text-xs text-muted-foreground">Members</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">12K</p>
                  <p className="text-xs text-muted-foreground">Posts</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">2.5K</p>
                  <p className="text-xs text-muted-foreground">Analyses</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">890</p>
                  <p className="text-xs text-muted-foreground">Verified</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
