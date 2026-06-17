'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Shield, Users, TrendingUp, Activity, Settings, Bell,
  DollarSign, BarChart3, PieChart, LineChart, AlertTriangle,
  CheckCircle, XCircle, Clock, Search, MoreHorizontal
} from 'lucide-react';

const stats = [
  { title: 'Total Users', value: '45,230', change: '+12.5%', positive: true },
  { title: 'Active Today', value: '8,450', change: '+8.2%', positive: true },
  { title: 'Trading Volume', value: '₹1,245Cr', change: '+15.3%', positive: true },
  { title: 'Premium Users', value: '2,340', change: '+22.1%', positive: true },
];

const recentUsers = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul@email.com', status: 'active', kyc: 'verified', joined: '2026-06-15', trades: 45 },
  { id: 2, name: 'Priya Patel', email: 'priya@email.com', status: 'active', kyc: 'pending', joined: '2026-06-14', trades: 12 },
  { id: 3, name: 'Amit Kumar', email: 'amit@email.com', status: 'suspended', kyc: 'verified', joined: '2026-06-10', trades: 0 },
  { id: 4, name: 'Sneha Reddy', email: 'sneha@email.com', status: 'active', kyc: 'verified', joined: '2026-06-08', trades: 89 },
  { id: 5, name: 'Vikram Singh', email: 'vikram@email.com', status: 'pending', kyc: 'pending', joined: '2026-06-17', trades: 0 },
];

const pendingKYC = [
  { id: 1, name: 'Priya Patel', documents: 'Aadhaar, PAN', submitted: '2026-06-14', status: 'pending' },
  { id: 2, name: 'Vikram Singh', documents: 'Aadhaar, PAN, Bank', submitted: '2026-06-17', status: 'pending' },
];

const alerts = [
  { id: 1, type: 'warning', message: 'High trading activity detected in INFY', time: '10 mins ago' },
  { id: 2, type: 'error', message: 'API rate limit exceeded for user user_12345', time: '25 mins ago' },
  { id: 3, type: 'success', message: 'Daily backup completed successfully', time: '1 hour ago' },
];

export default function AdminPage() {
  const [tab, setTab] = useState('overview');

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Shield className="h-8 w-8 text-red-400" />
            Admin Panel
          </h1>
          <p className="text-muted-foreground mt-1">Platform management and monitoring</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button variant="outline">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
            <Badge variant="destructive" className="ml-2">3</Badge>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <div className="flex items-end justify-between mt-1">
                <p className="text-2xl font-bold">{stat.value}</p>
                <Badge className={stat.positive ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'}>
                  {stat.change}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Tabs */}
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="grid grid-cols-5 w-full max-w-2xl">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="kyc">KYC</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Quick Stats */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Platform Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <TradesIcon className="h-5 w-5 text-blue-400 mb-2" />
                    <p className="text-2xl font-bold">12,450</p>
                    <p className="text-sm text-muted-foreground">Trades Today</p>
                  </div>
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                    <DollarSign className="h-5 w-5 text-green-400 mb-2" />
                    <p className="text-2xl font-bold">₹245Cr</p>
                    <p className="text-sm text-muted-foreground">Volume Today</p>
                  </div>
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <Users className="h-5 w-5 text-amber-400 mb-2" />
                    <p className="text-2xl font-bold">1,234</p>
                    <p className="text-sm text-muted-foreground">New Signups</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                  System Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div key={alert.id} className={cn(
                      'flex items-start gap-3 p-3 rounded-lg',
                      alert.type === 'error' && 'bg-red-400/10',
                      alert.type === 'warning' && 'bg-amber-400/10',
                      alert.type === 'success' && 'bg-green-400/10'
                    )}>
                      {alert.type === 'error' && <XCircle className="h-4 w-4 text-red-400 mt-0.5" />}
                      {alert.type === 'warning' && <AlertTriangle className="h-4 w-4 text-amber-400 mt-0.5" />}
                      {alert.type === 'success' && <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />}
                      <div className="flex-1">
                        <p className="text-sm">{alert.message}</p>
                        <p className="text-xs text-muted-foreground">{alert.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>User Management</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search users..." className="pl-10 w-64" />
                  </div>
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-sm text-muted-foreground border-b">
                      <th className="p-4">User</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">KYC</th>
                      <th className="p-4">Joined</th>
                      <th className="p-4">Trades</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-muted/50">
                        <td className="p-4">
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge className={cn(
                            user.status === 'active' && 'bg-green-400/10 text-green-400',
                            user.status === 'suspended' && 'bg-red-400/10 text-red-400',
                            user.status === 'pending' && 'bg-amber-400/10 text-amber-400'
                          )}>
                            {user.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge variant={user.kyc === 'verified' ? 'default' : 'outline'}>
                            {user.kyc}
                          </Badge>
                        </td>
                        <td className="p-4 text-sm">{user.joined}</td>
                        <td className="p-4 text-sm">{user.trades}</td>
                        <td className="p-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm">View</Button>
                            <Button variant="ghost" size="sm">Edit</Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="kyc" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Pending KYC Approvals</CardTitle>
                  <Badge variant="destructive">{pendingKYC.length}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingKYC.map((item) => (
                    <div key={item.id} className="p-4 rounded-lg border hover:border-blue-500/30">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.documents}</p>
                        </div>
                        <p className="text-xs text-muted-foreground">{item.submitted}</p>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button size="sm" variant="destructive">
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                        <Button size="sm" variant="outline">Review</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>KYC Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { label: 'Verified Users', value: 38520, total: 45230 },
                    { label: 'Pending Review', value: 2340, total: 45230 },
                    { label: 'Rejected', value: 890, total: 45230 },
                    { label: 'Expired Documents', value: 580, total: 45230 },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="flex justify-between text-sm mb-2">
                        <span>{stat.label}</span>
                        <span className="font-medium">{stat.value.toLocaleString()}</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-blue-500"
                          style={{ width: `${(stat.value / stat.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  User Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-center justify-center bg-muted/50 rounded-lg">
                  <BarChart3 className="h-12 w-12 text-muted-foreground opacity-50" />
                  <span className="ml-2 text-muted-foreground">Chart Placeholder</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChart className="h-5 w-5" />
                  Trading Volume
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-center justify-center bg-muted/50 rounded-lg">
                  <LineChart className="h-12 w-12 text-muted-foreground opacity-50" />
                  <span className="ml-2 text-muted-foreground">Chart Placeholder</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Platform Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Maintenance Mode</p>
                    <p className="text-sm text-muted-foreground">Temporarily disable user access</p>
                  </div>
                  <Button variant="outline">Enable</Button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">New User Registration</p>
                    <p className="text-sm text-muted-foreground">Allow new user signups</p>
                  </div>
                  <Badge className="bg-green-400/10 text-green-400">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">Auto KYC Verification</p>
                    <p className="text-sm text-muted-foreground">Automatic document verification</p>
                  </div>
                  <Badge className="bg-blue-400/10 text-blue-400">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TradesIcon({ className }: { className?: string }) {
  return <Activity className={className} />;
}
