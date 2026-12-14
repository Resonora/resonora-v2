import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HandpanRentalService } from '../../components/handpan-rental-layout/handpan-rental.service';
import { HandpanRental } from './handpan-rental';

describe('HandpanRental', () => {
  let component: HandpanRental;
  let fixture: ComponentFixture<HandpanRental>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HandpanRental],
      providers: [provideRouter([]), { provide: HandpanRentalService, useValue: { list: async () => [] } }],
    }).compileComponents();

    fixture = TestBed.createComponent(HandpanRental);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
