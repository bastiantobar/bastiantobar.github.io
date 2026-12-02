import { Component, signal } from '@angular/core';
import { ENGINEERING_PRINCIPLES, PROFILE_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact-approach',
  standalone: true,
  templateUrl: './contact-approach.component.html',
  styleUrl: './contact-approach.component.scss',
})
export class ContactApproachComponent {
  readonly profile = PROFILE_DATA;
  readonly principles = ENGINEERING_PRINCIPLES;
  readonly emailCopied = signal(false);

  copyEmail(): void {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(this.profile.email).then(() => {
        this.emailCopied.set(true);
        setTimeout(() => this.emailCopied.set(false), 2200);
      });
    }
  }

  printResume(): void {
    window.print();
  }
}
