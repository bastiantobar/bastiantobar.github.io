import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer py-4 no-print">
      <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start small">
        <div>
          &copy; {{ currentYear }} {{ profile.name }}. Construido con Angular 19 + Bootstrap 5 en GitHub Pages.
        </div>
        <div class="d-flex align-items-center gap-2 font-mono">
          <a [href]="profile.githubUrl" target="_blank" rel="noopener noreferrer" class="footer-link">
            <i class="bi bi-github me-1"></i>GitHub
          </a>
          <span>·</span>
          <a [href]="profile.linkedinUrl" target="_blank" rel="noopener noreferrer" class="footer-link">
            <i class="bi bi-linkedin me-1"></i>LinkedIn
          </a>
          <span>·</span>
          <span>{{ profile.domain }}</span>
        </div>
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      background-color: #0b1120;
      color: #94a3b8;
      border-top: 1px solid #1e293b;
    }

    .footer-link {
      color: #cbd5e1;
      text-decoration: none;

      &:hover {
        color: #ffffff;
      }
    }
  `,
})
export class FooterComponent {
  readonly profile = PROFILE_DATA;
  readonly currentYear = new Date().getFullYear();
}
