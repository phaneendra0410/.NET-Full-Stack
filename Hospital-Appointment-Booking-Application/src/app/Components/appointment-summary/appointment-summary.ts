import { Component, Input } from '@angular/core';
import { Appointment } from '../../Models/appointment';

@Component({
  selector: 'app-appointment-summary',
  standalone: true,
  imports: [],
  templateUrl: './appointment-summary.html',
  styleUrl: './appointment-summary.css',
})
export class AppointmentSummary {
  @Input() appointments: Appointment[] = [];

  get totalAppointments(): number { return this.appointments.length; }
  get confirmedAppointments(): number { return this.appointments.filter((item) => item.status === 'Confirmed').length; }
  get cancelledAppointments(): number { return this.appointments.filter((item) => item.status === 'Cancelled').length; }
}
