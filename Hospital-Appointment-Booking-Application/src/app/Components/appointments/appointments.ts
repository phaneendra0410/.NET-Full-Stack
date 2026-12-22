import { Component, ViewChild } from '@angular/core';
import { Appointment } from '../../Models/appointment';
import { AppointmentsForm } from '../appointments-form/appointments-form';
import { AppointmentsList } from '../appointments-list/appointments-list';
import { AppointmentSummary } from '../appointment-summary/appointment-summary';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [AppointmentsForm, AppointmentsList, AppointmentSummary],
  templateUrl: './appointments.html',
  styleUrl: './appointments.css',
})
export class Appointments {
  @ViewChild(AppointmentsForm) appointmentForm?: AppointmentsForm;

  appointments: Appointment[] = [];
  private nextId = 1001;

  addAppointment(appointment: Omit<Appointment, 'id' | 'status' | 'createdAt'>): void {
    const newAppointment: Appointment = {
      ...appointment,
      id: this.nextId++,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    this.appointments = [newAppointment, ...this.appointments];
  }

  cancelAppointment(id: number): void {
    this.appointments = this.appointments.map((appointment) =>
      appointment.id === id && appointment.status !== 'Cancelled'
        ? { ...appointment, status: 'Cancelled' }
        : appointment,
    );
  }

  clearChildForm(): void {
    this.appointmentForm?.resetAppointmentForm();
  }

  focusPatientName(): void {
    this.appointmentForm?.focusPatientName();
  }
}
