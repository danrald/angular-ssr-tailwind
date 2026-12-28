import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';

interface NavItem {
  label: string;
  path: string;
  icon: string;
  badge?: string;
  badgeColor?: string;
  exact?: boolean;
}

interface NavSection {
  title?: string;
  items: NavItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html'
})
export class SidebarComponent {
  readonly navService = inject(NavigationService);

  readonly navSections: NavSection[] = [
    {
      title: 'Main Navigation',
      items: [
        {
          label: 'Dashboard',
          path: '/',
          icon: 'home',
          exact: true
        },
        {
          label: 'Analytics',
          path: '/analytics',
          icon: 'analytics',
          badge: 'Live',
          badgeColor: 'bg-orange-50 text-orange-900 dark:bg-orange-950/60 dark:text-orange-300 border border-orange-200 dark:border-orange-800'
        },
        {
          label: 'Projects',
          path: '/projects',
          icon: 'folder',
          badge: '4'
        }
      ]
    },
    {
      title: 'Configuration',
      items: [
        {
          label: 'Settings',
          path: '/settings',
          icon: 'settings'
        }
      ]
    }
  ];

  handleLinkClick(): void {
    this.navService.closeMobile();
  }
}
