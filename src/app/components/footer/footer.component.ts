import { Component } from '@angular/core';
import { PROFILE_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer no-print">
      <div class="container footer-inner">
        <div>
          &copy; {{ currentYear }} {{ profile.name }}. Construido con Angular y desplegado en GitHub Pages.
        </div>
        <div class="footer-links font-mono">
          <a [href]="profile.githubUrl" target="_blank" rel="noopener noreferrer">GitHub</a>
          <span>·</span>
          <a [href]="profile.linkedinUrl" target="_blank" rel="noopener noreferrer">LinkedIn</a>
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
      padding: 2rem 0;
      font-size: 0.85rem;
      border-top: 1px solid #1e293b;
    }

    .footer-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      text-align: center;
    }

    .footer-links {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      font-size: 0.8rem;

      a:hover {
        color: #f8fafc;
      }
    }

    @media (min-width: 720px) {
      .footer-inner {
        flex-direction: row;
        text-align: left;
      }
    }
  `,
})
export class FooterComponent {
  readonly profile = PROFILE_DATA;
  readonly currentYear = new Date().getFullYear();
}
