import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';
import { Project } from '../project.model';
import { DeviceFrame } from '../device-frame/device-frame';

@Component({
  selector: 'app-project-card',
  imports: [DeviceFrame],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCard {
  readonly project = input.required<Project>();
  readonly priority = input(false);

  readonly active = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.playWhenVisibleOnTouch());
  }

  /** Touch screens have no hover: the video plays while the project is on screen. */
  private playWhenVisibleOnTouch(): void {
    if (typeof matchMedia !== 'function' || !matchMedia('(hover: none)').matches) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => this.active.set(entry.isIntersecting),
      { threshold: 0.7 },
    );
    observer.observe(this.host.nativeElement);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }

  hover(event: PointerEvent, active: boolean): void {
    if (event.pointerType === 'mouse') {
      this.active.set(active);
    }
  }
}
