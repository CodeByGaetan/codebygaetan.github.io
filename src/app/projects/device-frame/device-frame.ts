import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Project } from '../project.model';

/**
 * Presents a project inside its device frame: a plain screen for web, an iPhone
 * frame for mobile. The still image is shown at rest; the muted looping video
 * fades in and plays while `active` is true.
 */
@Component({
  selector: 'app-device-frame',
  templateUrl: './device-frame.html',
  styleUrl: './device-frame.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeviceFrame {
  readonly project = input.required<Project>();
  readonly active = input(false);
  readonly priority = input(false);

  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  constructor() {
    effect(() => {
      if (!this.isBrowser) {
        return;
      }
      const el = this.video()?.nativeElement;
      if (!el) {
        return;
      }
      if (this.active() && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // The `muted` attribute is ignored on elements created by script, and
        // browsers block autoplay with sound.
        el.muted = true;
        void el.play().catch(() => {});
      } else if (!el.paused) {
        el.pause();
        el.currentTime = 0;
      }
    });
  }
}
