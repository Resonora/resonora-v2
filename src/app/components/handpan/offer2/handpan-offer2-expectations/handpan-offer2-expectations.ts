import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CalBooking } from '../../../shared/cal-booking/cal-booking';

@Component({
  imports: [RouterLink, CalBooking],
  selector: 'app-handpan-offer2-expectations',
  styleUrls: ['./handpan-offer2-expectations.scss'],
  templateUrl: './handpan-offer2-expectations.html',
})
export class HandpanOffer2Expectations {}
