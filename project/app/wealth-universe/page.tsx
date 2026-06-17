'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Sun, Star, Orbit, Sparkles, ZoomIn, ZoomOut, RotateCcw,
  TrendingUp, Building, BarChart3, LineChart, Wallet, PiggyBank,
  DollarSign, Info
} from 'lucide-react';

const celestialBodies = [
  { id: 'stocks', name: 'Stocks', value: 420000, color: '#3B82F6', orbitRadius: 80, speed: 20, icon: LineChart },
  { id: 'mutual_funds', name: 'Mutual Funds', value: 850000, color: '#10B981', orbitRadius: 120, speed: 30, icon: BarChart3 },
  { id: 'fd', name: 'Fixed Deposits', value: 500000, color: '#F59E0B', orbitRadius: 160, speed: 40, icon: PiggyBank },
  { id: 'gold', name: 'Gold', value: 250000, color: '#EAB308', orbitRadius: 200, speed: 25, icon: Star },
  { id: 'real_estate', name: 'Real Estate', value: 7500000, color: '#EF4444', orbitRadius: 240, speed: 60, icon: Building },
  { id: 'cash', name: 'Cash', value: 180000, color: '#6B7280', orbitRadius: 280, speed: 15, icon: Wallet },
];

const totalNetWorth = celestialBodies.reduce((sum, b) => sum + b.value, 0);

function PlanetOrbit({ body, angle, selected, onClick }: {
  body: typeof celestialBodies[0];
  angle: number;
  selected: boolean;
  onClick: () => void;
}) {
  const x = Math.cos(angle) * body.orbitRadius;
  const y = Math.sin(angle) * body.orbitRadius * 0.4; // Elliptical orbit
  const size = Math.max(20, Math.min(60, (body.value / totalNetWorth) * 150));

  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={onClick}
      className="cursor-pointer"
      style={{ transition: 'transform 0.5s ease-out' }}
    >
      <circle
        r={size}
        fill={body.color}
        opacity={selected ? 1 : 0.8}
        className={cn(
          'transition-all duration-300',
          selected && 'filter drop-shadow-lg'
        )}
        style={{
          filter: selected ? `drop-shadow(0 0 20px ${body.color})` : 'none'
        }}
      />
      <text
        y={size + 15}
        textAnchor="middle"
        fill="currentColor"
        className="text-xs font-medium fill-foreground"
      >
        {body.name}
      </text>
    </g>
  );
}

export default function WealthUniversePage() {
  const [selectedBody, setSelectedBody] = useState<string | null>(null);
  const [angles, setAngles] = useState(celestialBodies.map(() => Math.random() * Math.PI * 2));
  const [isAnimating, setIsAnimating] = useState(true);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!isAnimating) return;

    const interval = setInterval(() => {
      setAngles(prev => prev.map((angle, i) =>
        angle + (0.02 * celestialBodies[i].speed) / 40
      ));
    }, 50);

    return () => clearInterval(interval);
  }, [isAnimating]);

  const selectedData = celestialBodies.find(b => b.id === selectedBody);
  const formatCurrency = (v: number) => `₹${v.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
            <Sun className="h-8 w-8 text-amber-400" />
            Wealth Universe
          </h1>
          <p className="text-muted-foreground mt-1">Visualize your investments as a galaxy</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.max(0.5, z - 0.1))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setZoom(z => Math.min(2, z + 0.1))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setIsAnimating(!isAnimating)}>
            <RotateCcw className={cn('h-4 w-4', isAnimating && 'animate-spin')} />
          </Button>
          <Badge className="bg-amber-400/10 text-amber-400">
            <Sparkles className="h-3 w-3 mr-1" />
            Interactive
          </Badge>
        </div>
      </div>

      {/* Universe Visualization */}
      <div className="grid lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 overflow-hidden">
          <CardContent className="p-0">
            <div className="relative bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 min-h-[500px]">
              {/* Stars background */}
              <div className="absolute inset-0 overflow-hidden">
                {Array.from({ length: 100 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full opacity-50"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 3}s`,
                    }}
                  />
                ))}
              </div>

              {/* Solar System */}
              <svg
                viewBox="-350 -200 700 400"
                className="w-full h-[500px]"
                style={{ transform: `scale(${zoom})`, transition: 'transform 0.3s' }}
              >
                {/* Orbit paths */}
                {celestialBodies.map((body) => (
                  <ellipse
                    key={`orbit-${body.id}`}
                    cx="0"
                    cy="0"
                    rx={body.orbitRadius}
                    ry={body.orbitRadius * 0.4}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.5"
                    strokeDasharray="4,4"
                    className="text-muted-foreground/20"
                  />
                ))}

                {/* Sun (Net Worth) */}
                <g transform="translate(0, 0)">
                  <circle
                    r={70}
                    fill="url(#sunGradient)"
                    className="filter drop-shadow-lg"
                    style={{ filter: 'drop-shadow(0 0 30px rgba(251, 191, 36, 0.6))' }}
                  />
                  <defs>
                    <radialGradient id="sunGradient">
                      <stop offset="0%" stopColor="#FCD34D" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#D97706" />
                    </radialGradient>
                  </defs>
                  <text
                    y="-5"
                    textAnchor="middle"
                    fill="white"
                    className="text-sm font-bold"
                  >
                    Net Worth
                  </text>
                  <text
                    y="15"
                    textAnchor="middle"
                    fill="white"
                    className="text-xs"
                  >
                    {formatCurrency(totalNetWorth)}
                  </text>
                </g>

                {/* Planets */}
                {celestialBodies.map((body, i) => (
                  <PlanetOrbit
                    key={body.id}
                    body={body}
                    angle={angles[i]}
                    selected={selectedBody === body.id}
                    onClick={() => setSelectedBody(selectedBody === body.id ? null : body.id)}
                  />
                ))}
              </svg>

              {/* Legend */}
              <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur p-3 rounded-lg">
                <p className="text-xs text-muted-foreground mb-2">Click on planets to explore</p>
                <p className="text-xs text-muted-foreground">Planet size = Investment value</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Details Panel */}
        <div className="space-y-4">
          <Card className={cn(
            'transition-colors',
            selectedData && 'bg-gradient-to-br from-blue-500/10 to-teal-400/5 border-blue-500/20'
          )}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                {selectedData ? (
                  <>
                    <div
                      className="h-8 w-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: selectedData.color + '20' }}
                    >
                      <selectedData.icon className="h-4 w-4" style={{ color: selectedData.color }} />
                    </div>
                    <CardTitle>{selectedData.name}</CardTitle>
                  </>
                ) : (
                  <>
                    <Info className="h-5 w-5 text-muted-foreground" />
                    <CardTitle>Select Asset</CardTitle>
                  </>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {selectedData ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Value</p>
                    <p className="text-3xl font-bold" style={{ color: selectedData.color }}>
                      {formatCurrency(selectedData.value)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Portfolio %</p>
                    <p className="text-xl font-medium">
                      {((selectedData.value / totalNetWorth) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="h-2 w-full rounded-full bg-secondary">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(selectedData.value / totalNetWorth) * 100}%`,
                        backgroundColor: selectedData.color
                      }}
                    />
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    View Details
                  </Button>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Orbit className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
                  <p className="text-sm text-muted-foreground">
                    Click on any planet in the universe to see details
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Universe Stats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Bodies</span>
                  <span>{celestialBodies.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Largest Asset</span>
                  <span className="text-green-400">Real Estate</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Diversification</span>
                  <span className="text-amber-400">Moderate</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Risk Level</span>
                  <span className="text-blue-400">Low</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Asset Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Asset Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
            {celestialBodies.map((body) => (
              <div
                key={body.id}
                className={cn(
                  'p-4 rounded-lg border cursor-pointer transition-all',
                  selectedBody === body.id
                    ? 'border-blue-500/50 bg-blue-500/10'
                    : 'hover:border-border'
                )}
                onClick={() => setSelectedBody(selectedBody === body.id ? null : body.id)}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: body.color }}
                  />
                  <span className="text-sm font-medium">{body.name}</span>
                </div>
                <p className="text-lg font-bold">{formatCurrency(body.value)}</p>
                <p className="text-xs text-muted-foreground">
                  {((body.value / totalNetWorth) * 100).toFixed(1)}% of universe
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
