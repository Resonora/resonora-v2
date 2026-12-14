import { DatePipe, NgOptimizedImage } from '@angular/common';
import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HandpanRentalService, RentalHandpan } from './handpan-rental.service';

@Component({
  imports: [DatePipe, NgOptimizedImage, RouterLink],
  selector: 'app-handpan-rental-layout',
  styleUrl: './handpan-rental-layout.scss',
  templateUrl: './handpan-rental-layout.html',
})
export class HandpanRentalLayout {
  protected readonly handpans = signal<RentalHandpan[]>([]);
  protected readonly state = signal<'loading' | 'loaded' | 'error'>('loading');

  private readonly rentals = inject(HandpanRentalService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const controller = new AbortController();
      this.destroyRef.onDestroy(() => controller.abort());
      void this.loadHandpans(controller.signal);
    });
  }

  private async loadHandpans(signal: AbortSignal): Promise<void> {
    try {
      this.handpans.set(await this.rentals.list(signal));
      this.state.set('loaded');
    } catch (error: unknown) {
      if (signal.aborted) return;
      console.error('Could not load handpan rentals', error);
      this.state.set('error');
    }
  }
}
