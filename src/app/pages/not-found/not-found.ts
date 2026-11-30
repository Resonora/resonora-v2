import { Component, DestroyRef, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { NotFoundHero } from '../../components/not-found-hero/not-found-hero';
import { StableViewportHeight } from '../../stable-viewport-height.directive';

@Component({
  imports: [NotFoundHero],
  hostDirectives: [StableViewportHeight],
  selector: 'app-not-found',
  styleUrl: './not-found.scss',
  templateUrl: './not-found.html',
})
export class NotFound {
  constructor() {
    const meta = inject(Meta);
    meta.updateTag({ name: 'robots', content: 'noindex' });
    inject(DestroyRef).onDestroy(() => meta.removeTag("name='robots'"));
  }
}

