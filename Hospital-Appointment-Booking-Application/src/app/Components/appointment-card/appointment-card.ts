import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { Appointment } from '../../Models/appointment';

@Component({
  selector: 'app-appointment-card',
  standalone: true,
  imports: [NgClass, DatePipe],
  templateUrl: './appointment-card.html',
  styleUrl: './appointment-card.css',
})
export class AppointmentCard {
  @Input({ required: true }) appointment!: Appointment;
  @Output() cancelAppointment = new EventEmitter<number>();

  cancel(): void {
    if (this.appointment.status !== 'Cancelled') this.cancelAppointment.emit(this.appointment.id);
  }
}
