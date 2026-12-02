import { Component, computed, signal } from '@angular/core';
import { STACK_CATEGORIES } from '../../data/portfolio.data';
import { StackFilterId } from '../../models/portfolio.model';

@Component({
  selector: 'app-tech-stack',
  standalone: true,
  templateUrl: './tech-stack.component.html',
  styleUrl: './tech-stack.component.scss',
})
export class TechStackComponent {
  readonly categories = STACK_CATEGORIES;
  readonly activeFilter = signal<StackFilterId>('all');

  readonly filters: { id: StackFilterId; label: string }[] = [
    { id: 'all', label: 'Todo el Stack' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'apis', label: 'APIs & Integración' },
    { id: 'devops', label: 'Datos & DevOps' },
    { id: 'ai', label: 'IA & Herramientas' },
  ];

  readonly filteredCategories = computed(() => {
    const selected = this.activeFilter();
    if (selected === 'all') {
      return this.categories;
    }
    return this.categories.filter((cat) => cat.id === selected);
  });

  setFilter(id: StackFilterId): void {
    this.activeFilter.set(id);
  }
}
