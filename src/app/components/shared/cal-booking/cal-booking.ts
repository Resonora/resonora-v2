import { Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-cal-booking',
  template: `
    <a class="booking-link" [href]="bookingUrl()" (click)="open($event, dialog)">
      Book session <span aria-hidden="true">→</span>
    </a>

    <dialog #dialog [attr.aria-label]="'Book ' + sessionName()" (close)="isOpen.set(false)">
      <div class="dialog-header">
        <div>
          <p>Book en tid</p>
          <h2>{{ sessionName() }}</h2>
        </div>
        <button type="button" class="close-button" (click)="dialog.close()" autofocus>
          Luk <span aria-hidden="true">×</span>
        </button>
      </div>
      @if (isOpen()) {
        <iframe [src]="embedUrl()" [title]="'Bookingkalender for ' + sessionName()" allow="payment"></iframe>
      }
      <p class="fallback">
        Kan du ikke se kalenderen?
        <a [href]="bookingUrl()" target="_blank" rel="noopener noreferrer">
          Åbn booking på Cal.com <span class="arrow-up-right" aria-hidden="true"></span><span class="sr-only"> (åbner i en ny fane)</span>
        </a>
      </p>
    </dialog>
  `,
  styleUrl: './cal-booking.scss',
})
export class CalBooking {
  readonly duration = input.required<'45min' | '90min'>();
  readonly sessionName = input.required<string>();
  readonly isOpen = signal(false);

  private readonly sanitizer = inject(DomSanitizer);
  readonly bookingUrl = computed(() => `https://cal.com/resonora/${this.duration()}`);
  readonly embedUrl = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(`${this.bookingUrl()}?theme=dark`),
  );

  open(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) {
      return;
    }

    dialog.showModal();
    this.isOpen.set(true);
    event.preventDefault();
  }
}
