import { Component, computed, signal } from '@angular/core';
import { HERO_CODE_TABS, HERO_STATS, PROFILE_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly profile = PROFILE_DATA;
  readonly stats = HERO_STATS;
  readonly codeTabs = HERO_CODE_TABS;

  readonly activeTabId = signal(HERO_CODE_TABS[0].id);
  readonly copied = signal(false);

  readonly activeTab = computed(
    () => this.codeTabs.find((t) => t.id === this.activeTabId()) ?? this.codeTabs[0]
  );

  selectTab(id: string): void {
    this.activeTabId.set(id);
    this.copied.set(false);
  }

  copySnippet(): void {
    const text = this.activeTab().rawText;
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        this.copied.set(true);
        setTimeout(() => this.copied.set(false), 2000);
      });
    }
  }
}
