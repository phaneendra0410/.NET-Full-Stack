import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment } from '../../Models/appointment';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [FormsModule, AppointmentCard],
  templateUrl: './appointments-list.html',
  styleUrl: './appointments-list.css',
})
export class AppointmentsList {
  @Input() appointments: Appointment[] = [];
  @Output() appointmentCancelled = new EventEmitter<number>();

  searchText = '';
  selectedDepartment = 'All';

  get departments(): string[] {
    return ['All', ...new Set(this.appointments.map((appointment) => appointment.department))];
  }

  get filteredAppointments(): Appointment[] {
    const query = this.searchText.trim().toLowerCase();
    return this.appointments.filter((appointment) => {
      const matchesName = appointment.patientName.toLowerCase().includes(query);
      const matchesDepartment = this.selectedDepartment === 'All' || appointment.department === this.selectedDepartment;
      return matchesName && matchesDepartment;
    });
  }

  forwardCancellation(id: number): void {
    this.appointmentCancelled.emit(id);
  }
}
