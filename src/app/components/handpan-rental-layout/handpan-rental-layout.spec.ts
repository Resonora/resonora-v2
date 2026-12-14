import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { HandpanRentalLayout } from './handpan-rental-layout';
import { HandpanRentalService, RentalHandpan } from './handpan-rental.service';

describe('HandpanRentalLayout', () => {
  let component: HandpanRentalLayout;
  let fixture: ComponentFixture<HandpanRentalLayout>;
  let list: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    list = vi.fn().mockResolvedValue([]);
    await TestBed.configureTestingModule({
      imports: [HandpanRentalLayout],
      providers: [provideRouter([]), { provide: HandpanRentalService, useValue: { list } }],
    }).compileComponents();

    fixture = TestBed.createComponent(HandpanRentalLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links to the instruments section on the rental page', () => {
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.hero-link')?.getAttribute('href')).toBe(
      '/handpan/udlejning#rental-instruments',
    );
    expect(root.querySelector('#rental-instruments')).not.toBeNull();
  });

  it('displays the returned instruments and their manually maintained availability', async () => {
    const handpans: RentalHandpan[] = [
      { id: 1, name: 'Amara', scale: 'D Amara', description: 'En varm klang', image_url: null, is_available: true, next_available_date: null },
      { id: 2, name: 'Testhandpan', scale: 'Testskala', description: 'Et testinstrument', image_url: null, is_available: false, next_available_date: '2027-01-15' },
    ];
    list.mockResolvedValue(handpans);
    fixture = TestBed.createComponent(HandpanRentalLayout);
    await fixture.whenStable();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.instrument-card');
    expect(cards).toHaveLength(2);
    expect(cards[0].textContent).toContain('Ledig');
    expect(cards[1].textContent).toContain('Forventes ledig 15.01.2027');
  });

  it('shows a contact fallback when the catalogue cannot be loaded', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      list.mockRejectedValue(new Error('Unavailable'));
      fixture = TestBed.createComponent(HandpanRentalLayout);
      await fixture.whenStable();

      const root = fixture.nativeElement as HTMLElement;
      expect(root.querySelector('.catalogue-message')?.textContent).toContain('kan ikke vises');
      expect(root.querySelector('.catalogue-message a')?.getAttribute('href')).toBe('/kontakt');
    } finally {
      log.mockRestore();
    }
  });
});
