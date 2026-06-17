import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format Indian currency (lakhs/crores)
export function formatIndianCurrency(
  value: number,
  options: {
    showSign?: boolean;
    compact?: boolean;
    fractionDigits?: number;
  } = {}
): string {
  const { showSign = false, compact = true } = options;
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : value > 0 && showSign ? '+' : '';

  if (compact) {
    if (absValue >= 10000000) {
      const formatted = (absValue / 10000000).toFixed(2);
      return `${sign}\u20B9${parseFloat(formatted)} Cr`;
    } else if (absValue >= 100000) {
      const formatted = (absValue / 100000).toFixed(2);
      return `${sign}\u20B9${parseFloat(formatted)} L`;
    } else if (absValue >= 1000) {
      const formatted = (absValue / 1000).toFixed(2);
      return `${sign}\u20B9${parseFloat(formatted)}K`;
    }
  }

  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(absValue);

  return `${sign}${formatted.replace(/^₹/, '')}`;
}

export function formatNumber(
  value: number,
  options: { decimals?: number; showSign?: boolean } = {}
): string {
  const { decimals = 0, showSign = false } = options;
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : value > 0 && showSign ? '+' : '';

  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: decimals,
  }).format(absValue);

  return `${sign}${formatted}`;
}

export function formatPercentage(
  value: number,
  options: { decimals?: number; showSign?: boolean } = {}
): string {
  const { decimals = 2, showSign = true } = options;
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : value > 0 && showSign ? '+' : '';
  return `${sign}${absValue.toFixed(decimals)}%`;
}

export function formatLargeNumber(value: number): string {
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (absValue >= 1000000000) {
    return `${sign}${(absValue / 1000000000).toFixed(2)}B`;
  } else if (absValue >= 1000000) {
    return `${sign}${(absValue / 1000000).toFixed(2)}M`;
  } else if (absValue >= 1000) {
    return `${sign}${(absValue / 1000).toFixed(2)}K`;
  }
  return `${sign}${absValue}`;
}

export function getPriceColorClass(value: number): string {
  if (value > 0) return 'text-green-400';
  if (value < 0) return 'text-red-400';
  return 'text-gray-400';
}

export function getRelativeTime(date: string | Date): string {
  const now = new Date();
  const d = new Date(date);
  const diff = now.getTime() - d.getTime();

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

export function isBrowser(): boolean {
  return typeof window !== 'undefined';
}
