import { Component, computed, signal } from '@angular/core';
import { EXPERIENCE_LIST } from '../../data/portfolio.data';
import { ExperienceScope } from '../../models/portfolio.model';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
})
export class ExperienceComponent {
  readonly experiences = EXPERIENCE_LIST;
  readonly activeScope = signal<ExperienceScope>('all');

  readonly scopes: { id: ExperienceScope; label: string }[] = [
    { id: 'all', label: 'Toda la trayectoria (6)' },
    { id: 'europa', label: 'España / Europa' },
    { id: 'banca', label: 'Banca / Chile' },
    { id: 'freelance', label: 'Freelance Web' },
  ];

  readonly filteredExperiences = computed(() => {
    const scope = this.activeScope();
    if (scope === 'all') {
      return this.experiences;
    }
    return this.experiences.filter((item) => item.scope === scope);
  });

  setScope(scope: ExperienceScope): void {
    this.activeScope.set(scope);
  }
}
