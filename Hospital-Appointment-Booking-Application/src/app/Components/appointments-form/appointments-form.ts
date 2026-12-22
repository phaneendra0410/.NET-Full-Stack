import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Appointment } from '../../Models/appointment';

interface AppointmentFormValue {
  patientName: string;
  email: string;
  phone: string;
  age: number | null;
  gender: 'Male' | 'Female' | 'Other' | '';
  department: string;
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  termsAccepted: boolean;
}

@Component({
  selector: 'app-appointments-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './appointments-form.html',
  styleUrl: './appointments-form.css',
})
export class AppointmentsForm {
  @Output() appointmentBooked = new EventEmitter<Omit<Appointment, 'id' | 'status' | 'createdAt'>>();
  @ViewChild('appointmentNgForm') appointmentNgForm?: NgForm;
  @ViewChild('patientNameInput') patientNameInput?: ElementRef<HTMLInputElement>;

  readonly departments = ['General Medicine', 'Cardiology', 'Dermatology', 'Orthopedics', 'Neurology'];
  readonly doctorsByDepartment: Record<string, string[]> = {
    'General Medicine': ['Dr. Arjun Rao', 'Dr. Meera Nair'],
    Cardiology: ['Dr. Vikram Shah', 'Dr. Ananya Reddy'],
    Dermatology: ['Dr. Kavya Iyer', 'Dr. Rahul Menon'],
    Orthopedics: ['Dr. Sandeep Kumar', 'Dr. Nisha Patel'],
    Neurology: ['Dr. Aditya Verma', 'Dr. Priya Das'],
  };

  formData: AppointmentFormValue = this.emptyForm();
  readonly minDate = this.getToday();
  submitted = false;

  get availableDoctors(): string[] {
    return this.doctorsByDepartment[this.formData.department] ?? [];
  }

  onDepartmentChange(): void {
    this.formData.doctorName = '';
  }

  submitAppointment(form: NgForm): void {
    if (form.invalid || !this.formData.termsAccepted || this.formData.age === null) {
      form.control.markAllAsTouched();
      return;
    }

    const { termsAccepted: _termsAccepted, ...appointment } = this.formData;
    this.appointmentBooked.emit({ ...appointment, age: Number(appointment.age), gender: appointment.gender as 'Male' | 'Female' | 'Other' });
    this.submitted = true;
    this.formData = this.emptyForm();
    this.appointmentNgForm?.resetForm(this.formData);
  }

  resetAppointmentForm(): void {
    this.formData = this.emptyForm();
    this.submitted = false;
    this.appointmentNgForm?.resetForm(this.formData);
  }

  focusPatientName(): void {
    this.patientNameInput?.nativeElement.focus();
  }

  private emptyForm(): AppointmentFormValue {
    return {
      patientName: '', email: '', phone: '', age: null, gender: '', department: '',
      doctorName: '', appointmentDate: '', appointmentTime: '', reason: '', termsAccepted: false,
    };
  }

  private getToday(): string {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }
}
