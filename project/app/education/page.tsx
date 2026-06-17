'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  GraduationCap, BookOpen, Video, FileText, Award, Clock,
  Play, CheckCircle, Lock, Star, ChevronRight, Sparkles,
  Brain, TrendingUp, BarChart3
} from 'lucide-react';

function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn('relative h-2 w-full overflow-hidden rounded-full bg-secondary', className)}>
      <div className="h-full bg-primary transition-all" style={{ width: `${value}%` }} />
    </div>
  );
}

const courses = [
  {
    id: 1,
    title: 'Stock Market Basics',
    category: 'basics',
    difficulty: 'beginner',
    duration: 45,
    lessons: 8,
    enrolled: true,
    progress: 75,
    thumbnail: '/courses/basics.jpg',
    description: 'Learn the fundamentals of stock market investing',
  },
  {
    id: 2,
    title: 'Technical Analysis Mastery',
    category: 'technical',
    difficulty: 'intermediate',
    duration: 120,
    lessons: 15,
    enrolled: true,
    progress: 30,
    thumbnail: '/courses/technical.jpg',
    description: 'Master chart patterns and indicators',
  },
  {
    id: 3,
    title: 'Fundamental Analysis Pro',
    category: 'fundamental',
    difficulty: 'intermediate',
    duration: 90,
    lessons: 12,
    enrolled: false,
    progress: 0,
    thumbnail: '/courses/fundamental.jpg',
    description: 'Analyze company financials like a pro',
  },
  {
    id: 4,
    title: 'Options Trading Strategies',
    category: 'derivatives',
    difficulty: 'advanced',
    duration: 180,
    lessons: 20,
    enrolled: false,
    progress: 0,
    thumbnail: '/courses/options.jpg',
    description: 'Advanced options strategies for income',
    premium: true,
  },
  {
    id: 5,
    title: 'Portfolio Management',
    category: 'advanced',
    difficulty: 'advanced',
    duration: 150,
    lessons: 18,
    enrolled: false,
    progress: 0,
    thumbnail: '/courses/portfolio.jpg',
    description: 'Build and manage winning portfolios',
  },
  {
    id: 6,
    title: 'Risk Management Essentials',
    category: 'risk',
    difficulty: 'intermediate',
    duration: 60,
    lessons: 10,
    enrolled: true,
    progress: 100,
    thumbnail: '/courses/risk.jpg',
    description: 'Protect your capital in any market',
  },
];

const achievements = [
  { id: 1, name: 'First Steps', description: 'Complete your first course', earned: true, icon: GraduationCap },
  { id: 2, name: 'Chart Reader', description: 'Master technical analysis basics', earned: true, icon: BarChart3 },
  { id: 3, name: 'Risk Manager', description: 'Complete risk management course', earned: true, icon: Award },
  { id: 4, name: 'Fundamentals Pro', description: 'Complete fundamental analysis', earned: false, icon: TrendingUp },
  { id: 5, name: 'Options Master', description: 'Master options trading', earned: false, icon: Brain },
];

const quizzes = [
  { id: 1, name: 'Stock Basics Quiz', questions: 10, duration: 10, bestScore: 85, completed: true },
  { id: 2, name: 'Technical Analysis Quiz', questions: 15, duration: 15, bestScore: null, completed: false },
  { id: 3, name: 'Risk Management Quiz', questions: 10, duration: 10, bestScore: 92, completed: true },
];

export default function EducationPage() {
  const [activeTab, setActiveTab] = useState('courses');

  const enrolledCourses = courses.filter(c => c.enrolled);
  const completedCourses = courses.filter(c => c.progress === 100);
  const totalXP = achievements.filter(a => a.earned).length * 100;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-blue-400" />
            AI Education Hub
          </h1>
          <p className="text-muted-foreground mt-1">Learn investing with adaptive courses</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-amber-400/10 text-amber-400">
            <Star className="h-3 w-3 mr-1" />
            {totalXP} XP
          </Badge>
          <Badge variant="outline">
            Level 3 Investor
          </Badge>
        </div>
      </div>

      {/* Progress Summary */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/20 to-blue-500/5 border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-muted-foreground">Enrolled</p>
                <p className="text-2xl font-bold">{enrolledCourses.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{completedCourses.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-amber-400" />
              <div>
                <p className="text-sm text-muted-foreground">Badges</p>
                <p className="text-2xl font-bold">{achievements.filter(a => a.earned).length}/{achievements.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Hours Learned</p>
                <p className="text-2xl font-bold">24</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="my-learning">My Learning</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
        </TabsList>

        <TabsContent value="courses" className="mt-6">
          {/* Course Categories */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {['All', 'Basics', 'Technical', 'Fundamental', 'Derivatives', 'Risk'].map((cat) => (
              <Button key={cat} variant="outline" size="sm">
                {cat}
              </Button>
            ))}
          </div>

          {/* Course Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="hover:border-blue-500/30 transition-colors">
                <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-teal-400/20 rounded-t-lg flex items-center justify-center">
                  {course.enrolled && course.progress > 0 ? (
                    <Play className="h-12 w-12 text-white opacity-75" />
                  ) : course.premium ? (
                    <Lock className="h-12 w-12 text-white opacity-50" />
                  ) : (
                    <BookOpen className="h-12 w-12 text-white opacity-50" />
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">{course.category}</Badge>
                    <Badge className={cn(
                      'text-xs',
                      course.difficulty === 'beginner' && 'bg-green-400/10 text-green-400',
                      course.difficulty === 'intermediate' && 'bg-blue-400/10 text-blue-400',
                      course.difficulty === 'advanced' && 'bg-amber-400/10 text-amber-400',
                    )}>
                      {course.difficulty}
                    </Badge>
                    {course.premium && (
                      <Badge className="bg-amber-400/10 text-amber-400 text-xs">Premium</Badge>
                    )}
                  </div>
                  <h3 className="font-semibold mb-1">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{course.description}</p>

                  {course.enrolled && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <ProgressBar value={course.progress} />
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <span>{course.lessons} lessons</span>
                    <span>{course.duration} min</span>
                  </div>

                  <Button
                    className="w-full"
                    variant={course.enrolled ? 'default' : 'outline'}
                    disabled={course.premium && !enrolledCourses.length}
                  >
                    {course.enrolled ? (
                      course.progress === 100 ? 'Review Course' : 'Continue Learning'
                    ) : (
                      course.premium ? 'Unlock Premium' : 'Enroll Free'
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my-learning" className="mt-6">
          <div className="grid gap-4">
            {enrolledCourses.map((course) => (
              <Card key={course.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="h-20 w-20 rounded-lg bg-gradient-to-br from-blue-500/20 to-teal-400/20 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="h-8 w-8 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{course.title}</h3>
                      <p className="text-sm text-muted-foreground">{course.lessons} lessons | {course.duration} min</p>
                      <div className="mt-2 flex items-center gap-4">
                        <div className="flex-1">
                          <ProgressBar value={course.progress} className="h-2" />
                        </div>
                        <span className="text-sm font-medium">{course.progress}%</span>
                      </div>
                    </div>
                    <Button>
                      {course.progress === 100 ? 'Review' : 'Continue'}
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="mt-6">
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={cn(
                'text-center',
                !achievement.earned && 'opacity-50'
              )}>
                <CardContent className="p-6">
                  <div className={cn(
                    'h-16 w-16 mx-auto rounded-full flex items-center justify-center mb-3',
                    achievement.earned ? 'bg-amber-400/20' : 'bg-muted'
                  )}>
                    <achievement.icon className={cn(
                      'h-8 w-8',
                      achievement.earned ? 'text-amber-400' : 'text-muted-foreground'
                    )} />
                  </div>
                  <h4 className="font-medium">{achievement.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{achievement.description}</p>
                  {achievement.earned && (
                    <Badge className="mt-2 bg-green-400/10 text-green-400">Earned</Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="quizzes" className="mt-6">
          <div className="grid md:grid-cols-2 gap-4">
            {quizzes.map((quiz) => (
              <Card key={quiz.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold">{quiz.name}</h3>
                    {quiz.completed && (
                      <Badge className="bg-green-400/10 text-green-400">Completed</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span>{quiz.questions} questions</span>
                    <span>{quiz.duration} mins</span>
                  </div>
                  {quiz.bestScore !== null && (
                    <div className="mb-3 p-2 rounded bg-muted/50">
                      <span className="text-sm text-muted-foreground">Best Score: </span>
                      <span className="font-bold">{quiz.bestScore}%</span>
                    </div>
                  )}
                  <Button className="w-full" variant={quiz.completed ? 'outline' : 'default'}>
                    {quiz.completed ? 'Retake Quiz' : 'Start Quiz'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* AI Recommendations */}
      <Card className="bg-gradient-to-br from-blue-500/10 to-teal-400/5 border-blue-500/20">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-400" />
            <CardTitle>AI Learning Recommendations</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Based on your learning progress and knowledge gaps, we recommend:
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-background/50 border">
              <h4 className="font-medium mb-2">Complete Technical Analysis</h4>
              <p className="text-xs text-muted-foreground mb-3">70% remaining - strengthen your chart reading skills</p>
              <Button size="sm" variant="outline">Continue</Button>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border">
              <h4 className="font-medium mb-2">Start Fundamental Analysis</h4>
              <p className="text-xs text-muted-foreground mb-3">Learn to value companies and pick quality stocks</p>
              <Button size="sm">Enroll Now</Button>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border">
              <h4 className="font-medium mb-2">Take Technical Quiz</h4>
              <p className="text-xs text-muted-foreground mb-3">Test your understanding of chart patterns</p>
              <Button size="sm" variant="outline">Start Quiz</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
