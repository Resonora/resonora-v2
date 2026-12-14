import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { CalBooking } from './cal-booking';

describe('CalBooking', () => {
  it('opens the selected calendar on demand and removes it when closed', async () => {
    const fixture = TestBed.createComponent(CalBooking);
    fixture.componentRef.setInput('duration', '45min');
    fixture.componentRef.setInput('sessionName', 'Det første møde');
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const dialog = root.querySelector('dialog')!;
    const link = root.querySelector<HTMLAnchorElement>('.booking-link')!;
    dialog.showModal = vi.fn();

    expect(root.querySelector('iframe')).toBeNull();
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(click);
    await fixture.whenStable();

    expect(click.defaultPrevented).toBe(true);
    expect(dialog.showModal).toHaveBeenCalledOnce();
    expect(root.querySelector('iframe')?.getAttribute('src')).toBe(
      'https://cal.com/resonora/45min?theme=dark',
    );
    expect(root.querySelector('.fallback a')?.getAttribute('href')).toBe(
      'https://cal.com/resonora/45min',
    );

    dialog.dispatchEvent(new Event('close'));
    await fixture.whenStable();
    expect(root.querySelector('iframe')).toBeNull();
  });

  it('preserves modified clicks for opening the booking link normally', async () => {
    const fixture = TestBed.createComponent(CalBooking);
    fixture.componentRef.setInput('duration', '90min');
    fixture.componentRef.setInput('sessionName', 'De første melodier');
    await fixture.whenStable();

    const dialog = (fixture.nativeElement as HTMLElement).querySelector('dialog')!;
    dialog.showModal = vi.fn();
    const click = new MouseEvent('click', { ctrlKey: true, cancelable: true });
    fixture.componentInstance.open(click, dialog);

    expect(click.defaultPrevented).toBe(false);
    expect(dialog.showModal).not.toHaveBeenCalled();
  });
});
