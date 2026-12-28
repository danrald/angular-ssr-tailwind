import { Component, inject, signal, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  readonly navService = inject(NavigationService);
  private readonly platformId = inject(PLATFORM_ID);

  // SSR proof signals
  readonly renderPlatform = signal<string>('Server (Node.js)');
  readonly renderTimestamp = signal<string>('');
  readonly counter = signal<number>(0);
  readonly isHydrated = signal<boolean>(false);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.renderPlatform.set('Client Browser (Hydrated)');
      this.isHydrated.set(true);
    } else {
      this.renderPlatform.set('Server (Node.js Express)');
    }
    this.renderTimestamp.set(new Date().toUTCString());
  }

  incrementCounter(): void {
    this.counter.update(c => c + 1);
  }

  resetCounter(): void {
    this.counter.set(0);
  }
}
