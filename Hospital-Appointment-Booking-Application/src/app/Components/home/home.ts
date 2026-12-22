import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly hospitalName = 'Manipal Care Hospital';
  readonly information = 'Your health is our priority. Our multidisciplinary team is committed to providing safe, personal and reliable care for every patient.';
  readonly hospitalImage = 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=85';
  readonly departments = [
    { icon: 'bi-heart-pulse', name: 'Cardiology', detail: 'Heart and vascular care' },
    { icon: 'bi-bandaid', name: 'Dermatology', detail: 'Skin, hair and nail care' },
    { icon: 'bi-person-walking', name: 'Orthopedics', detail: 'Bones, joints and mobility' },
    { icon: 'bi-brain', name: 'Neurology', detail: 'Brain and nervous system care' },
  ];
}
