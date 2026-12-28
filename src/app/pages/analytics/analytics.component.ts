import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.component.html'
})
export class AnalyticsComponent {
  readonly metrics = [
    { label: 'Time to First Byte (TTFB)', value: '34 ms', target: '< 100 ms', status: 'optimal' },
    { label: 'First Contentful Paint (FCP)', value: '0.4 s', target: '< 1.8 s', status: 'optimal' },
    { label: 'Largest Contentful Paint (LCP)', value: '0.8 s', target: '< 2.5 s', status: 'optimal' },
    { label: 'Cumulative Layout Shift (CLS)', value: '0.00', target: '< 0.1', status: 'optimal' }
  ];

  readonly latencyComparison = [
    { framework: 'Angular SSR (Current)', latency: 24, percentage: 20, color: 'bg-orange-800 dark:bg-orange-600' },
    { framework: 'Standard SPA (Client Render)', latency: 120, percentage: 85, color: 'bg-stone-400 dark:bg-stone-600' },
    { framework: 'Traditional MPA', latency: 65, percentage: 48, color: 'bg-stone-600 dark:bg-stone-500' }
  ];
}
