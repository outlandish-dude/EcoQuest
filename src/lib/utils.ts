import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...classes: (string | undefined | null | false)[]) {
  return twMerge(clsx(classes));
}

export function formatNumber(n: number, decimals = 1): string {
  return n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
