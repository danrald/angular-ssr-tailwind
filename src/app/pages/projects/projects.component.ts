import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  description: string;
  status: 'In Progress' | 'Completed' | 'Review';
  progress: number;
  tags: string[];
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  readonly activeFilter = signal<string>('All');

  readonly projects: Project[] = [
    {
      id: 1,
      title: 'Angular SSR Platform',
      description: 'Server-side rendered application with Express 5, dynamic streaming, and client-side hydration.',
      status: 'In Progress',
      progress: 85,
      tags: ['Angular', 'SSR', 'Tailwind', 'Node.js']
    },
    {
      id: 2,
      title: 'Interactive Collapsible Sidebar',
      description: 'Fully responsive side navigation bar supporting full hide, rail collapse, and mobile drawer.',
      status: 'Completed',
      progress: 100,
      tags: ['Tailwind', 'Signals', 'A11y']
    },
    {
      id: 3,
      title: 'Design System & Utility Layer',
      description: 'Cohesive color palette, accessible contrast ratios, and modern glassmorphic top navigation bar.',
      status: 'Completed',
      progress: 100,
      tags: ['Tailwind v4', 'CSS']
    },
    {
      id: 4,
      title: 'Performance & SEO Audit',
      description: 'Core Web Vitals optimization targeting 100/100 Lighthouse score on SSR hydration.',
      status: 'Review',
      progress: 60,
      tags: ['Lighthouse', 'Vitals', 'SSR']
    }
  ];

  setFilter(filter: string): void {
    this.activeFilter.set(filter);
  }

  get filteredProjects(): Project[] {
    const f = this.activeFilter();
    if (f === 'All') return this.projects;
    return this.projects.filter(p => p.status === f);
  }
}
