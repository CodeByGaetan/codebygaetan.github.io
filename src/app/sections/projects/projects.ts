import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../../projects/projects.data';
import { ProjectCard } from '../../projects/project-card/project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  readonly projects = PROJECTS;
}
