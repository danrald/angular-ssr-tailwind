import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../services/navigation.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.component.html'
})
export class SettingsComponent {
  readonly navService = inject(NavigationService);
  readonly themeService = inject(ThemeService);

  readonly savedMessage = signal<string | null>(null);
  readonly ssrCacheEnabled = signal<boolean>(true);
  readonly eventReplayEnabled = signal<boolean>(true);

  toggleSsrCache(): void {
    this.ssrCacheEnabled.update(v => !v);
    this.showSaveNotification('SSR Caching preference updated.');
  }

  toggleEventReplay(): void {
    this.eventReplayEnabled.update(v => !v);
    this.showSaveNotification('Event Replay setting updated.');
  }

  private showSaveNotification(msg: string): void {
    this.savedMessage.set(msg);
    setTimeout(() => {
      this.savedMessage.set(null);
    }, 3000);
  }
}
