import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CalBooking } from '../../../shared/cal-booking/cal-booking';

@Component({
  imports: [RouterLink, CalBooking],
  selector: 'app-handpan-offer1-expectations',
  styleUrls: ['./handpan-offer1-expectations.scss'],
  templateUrl: './handpan-offer1-expectations.html',
})
export class HandpanOffer1Expectations {}
