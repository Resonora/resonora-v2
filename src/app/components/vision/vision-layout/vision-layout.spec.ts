import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { VisionLayout } from './vision-layout';

describe('VisionLayout', () => {
  let component: VisionLayout;
  let fixture: ComponentFixture<VisionLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisionLayout],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(VisionLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a chronological vision story with images and a contact link', () => {
    const root = fixture.nativeElement as HTMLElement;
    const dates = Array.from(root.querySelectorAll('.timeline time'), (date) => date.getAttribute('datetime'));

    expect(dates.length).toBeGreaterThan(0);
    for (const date of dates) {
      expect(date).toMatch(/^\d{4}-(0[1-9]|1[0-2])$/);
    }
    expect(dates).toEqual([...dates].sort());
    expect(root.querySelector('.vision-background img')?.getAttribute('src')).toBeTruthy();
    expect(root.querySelectorAll('.story-image img').length).toBeGreaterThan(0);
    expect(root.querySelector('.contact-link')?.getAttribute('href')).toBe('/kontakt');
  });
});
