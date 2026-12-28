import { Injectable, signal, computed, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private readonly platformId = inject(PLATFORM_ID);

  // Desktop sidebar visibility (can completely hide the sidebar)
  readonly isSidebarVisible = signal<boolean>(true);

  // Desktop sidebar collapsed state (compact icon-only rail)
  readonly isSidebarCollapsed = signal<boolean>(false);

  // Mobile drawer state (open/close off-canvas on smaller screens)
  readonly isMobileOpen = signal<boolean>(false);

  // Computed helper for sidebar width class
  readonly sidebarWidthClass = computed(() => {
    if (!this.isSidebarVisible()) return 'w-0 -translate-x-full lg:w-0 lg:overflow-hidden';
    return this.isSidebarCollapsed() ? 'w-20' : 'w-64';
  });

  // Toggle complete sidebar visibility (hide/show)
  toggleSidebarVisibility(): void {
    this.isSidebarVisible.update(v => !v);
  }

  // Toggle collapsed icon-rail mode
  toggleSidebarCollapse(): void {
    if (!this.isSidebarVisible()) {
      this.isSidebarVisible.set(true);
      this.isSidebarCollapsed.set(false);
      return;
    }
    this.isSidebarCollapsed.update(v => !v);
  }

  // Mobile off-canvas drawer toggles
  toggleMobile(): void {
    this.isMobileOpen.update(v => !v);
  }

  closeMobile(): void {
    this.isMobileOpen.set(false);
  }

  openMobile(): void {
    this.isMobileOpen.set(true);
  }

  // Explicit setters
  showSidebar(): void {
    this.isSidebarVisible.set(true);
  }

  hideSidebar(): void {
    this.isSidebarVisible.set(false);
  }
}
