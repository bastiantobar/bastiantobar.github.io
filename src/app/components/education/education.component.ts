import { Component } from '@angular/core';
import { EDUCATION_LIST, PROFILE_DATA } from '../../data/portfolio.data';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  readonly education = EDUCATION_LIST;
  readonly languages = PROFILE_DATA.languages;
}
