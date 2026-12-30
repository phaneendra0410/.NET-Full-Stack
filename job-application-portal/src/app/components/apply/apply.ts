import { ApplicationService } from './../../services/application';
import { Component, OnInit, OnDestroy } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';



import { nameValidator } from '../../validators/name.validator';
import { emailDomainValidator } from '../../validators/email-domain.validator';
import { passwordStrengthValidator } from '../../validators/password-strength.validator';
import { passwordMatchValidator } from '../../validators/password-match.validator';
import { minimumAgeValidator } from '../../validators/age.validator';
import { usernameValidator } from '../../validators/username.validator';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './apply.html',
  styleUrl: './apply.css'
})
export class ApplyComponent implements OnInit, OnDestroy {

  applicationForm!: FormGroup;

  successMessage = '';

  private experienceSubscription?: Subscription;

  qualifications = [
    'B.Tech', 'B.E', 'B.Sc', 'BCA',
    'MCA', 'M.Tech', 'MBA'
  ];

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  proficiencyLevels = [
    'Beginner',
    'Intermediate',
    'Advanced'
  ];

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({

        fullName: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            nameValidator()
          ]
        ],

        email: [
          '',
          [
            Validators.required,
            Validators.email,
            emailDomainValidator([
              'gmail.com',
              'outlook.com',
              'yahoo.com'
            ])
          ]
        ],

        phoneNumber: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[0-9]{10}$/)
          ]
        ],

        dateOfBirth: [
          '',
          [
            Validators.required,
            minimumAgeValidator(18)
          ]
        ],

        gender: ['', Validators.required],

        address: [
          '',
          [
            Validators.required,
            Validators.minLength(10)
          ]
        ],

        city: ['', Validators.required],

        pinCode: [
          '',
          [
            Validators.required,
            Validators.pattern(/^[0-9]{6}$/)
          ]
        ]

      }),

      educationalInformation: this.fb.group({

        qualification: ['', Validators.required],

        specialization: ['', Validators.required],

        collegeName: ['', Validators.required],

        graduationYear: [
          '',
          [
            Validators.required,
            Validators.min(1900),
            Validators.max(new Date().getFullYear()),
            Validators.pattern(/^[0-9]{4}$/)
          ]
        ],

        percentage: [
          '',
          [
            Validators.required,
            Validators.min(0),
            Validators.max(100)
          ]
        ]

      }),

      professionalInformation: this.fb.group({

        jobRole: ['', Validators.required],

        experienceType: ['Fresher', Validators.required],

        yearsOfExperience: [null],

        previousCompany: [''],

        expectedSalary: [
          '',
          [
            Validators.required,
            Validators.min(15000)
          ]
        ],

        preferredLocation: ['', Validators.required],

        noticePeriod: ['']

      }),

      skills: this.fb.array([
        this.createSkill()
      ]),

      projects: this.fb.array([]),

      accountInformation: this.fb.group({

        username: [
          '',
          [
            Validators.required,
            Validators.minLength(5),
            usernameValidator()
          ]
        ],

        password: [
          '',
          [
            Validators.required,
            passwordStrengthValidator()
          ]
        ],

        confirmPassword: [
          '',
          Validators.required
        ],

        terms: [
          false,
          Validators.requiredTrue
        ]

      }, {
        validators: passwordMatchValidator()
      })

    });

    this.setupExperienceValidation();
  }

  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  // Create Skill FormGroup

  createSkill(): FormGroup {

    return this.fb.group({

      skillName: ['', Validators.required],

      proficiency: ['', Validators.required]

    });
  }

  // Add Skill

  addSkill(): void {

    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  // Remove Skill

  removeSkill(index: number): void {

    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  // Prevent duplicate skills

  hasDuplicateSkills(): boolean {

    const names = this.skills.controls.map(control =>
      control.get('skillName')?.value?.trim().toLowerCase()
    ).filter(Boolean);

    return new Set(names).size !== names.length;
  }

  // Create Project FormGroup

  createProject(): FormGroup {

    return this.fb.group({

      projectTitle: ['', Validators.required],

      technologiesUsed: ['', Validators.required],

      projectDescription: [
        '',
        [
          Validators.required,
          Validators.minLength(20)
        ]
      ],

      githubUrl: [
        '',
        Validators.pattern(
          /^https?:\/\/(www\.)?github\.com\/.+$/i
        )
      ]

    });
  }

  // Add Project

  addProject(): void {
    this.projects.push(this.createProject());
  }

  // Remove Project

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  // Conditional Validation

  setupExperienceValidation(): void {

    const experienceControl =
      this.professionalInformation.get('experienceType');

    this.experienceSubscription =
      experienceControl?.valueChanges.subscribe(value => {

        const years = this.professionalInformation.get(
          'yearsOfExperience'
        );

        const company = this.professionalInformation.get(
          'previousCompany'
        );

        const notice = this.professionalInformation.get(
          'noticePeriod'
        );

        if (value === 'Experienced') {

          years?.setValidators([
            Validators.required,
            Validators.min(0.1)
          ]);

          company?.setValidators([
            Validators.required
          ]);

          notice?.setValidators([
            Validators.required
          ]);

        } else {

          years?.clearValidators();
          company?.clearValidators();
          notice?.clearValidators();

          years?.reset(null);
          company?.reset('');
          notice?.reset('');

        }

        years?.updateValueAndValidity();
        company?.updateValueAndValidity();
        notice?.updateValueAndValidity();

      });

  }

  // Bootstrap Validation Classes

  isInvalid(control: any): boolean {
    return control?.invalid &&
      (control?.touched || control?.dirty);
  }

  isValid(control: any): boolean {
    return control?.valid &&
      (control?.touched || control?.dirty);
  }

  // Sample application using setValue()

  populateSample(): void {

    this.applicationForm.setValue({

      personalInformation: {
        fullName: 'John Smith',
        email: 'john@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2000-05-15',
        gender: 'Male',
        address: '123 Main Road, Hyderabad',
        city: 'Hyderabad',
        pinCode: '500001'
      },

      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'ABC Engineering College',
        graduationYear: new Date().getFullYear(),
        percentage: 85
      },

      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: 25000,
        preferredLocation: 'Hyderabad',
        noticePeriod: ''
      },

      skills: [
        {
          skillName: 'Angular',
          proficiency: 'Advanced'
        }
      ],

      projects: [],

      accountInformation: {
        username: 'john123',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        terms: true
      }

    });

  }

  // Update selected values using patchValue()

  updatePersonalInformation(): void {

    this.personalInformation.patchValue({

      city: 'Vijayawada',
      pinCode: '520001'

    });

  }

  // Submit Form

  onSubmit(): void {

    if (this.applicationForm.invalid || this.hasDuplicateSkills()) {

      this.applicationForm.markAllAsTouched();

      return;
    }

    // Retrieve all values

    const formData = this.applicationForm.getRawValue();

    // Exclude account information

    const {
      accountInformation,
      ...applicationData
    } = formData;

    this.applicationService.addApplication(applicationData);

    this.successMessage = 'Application submitted successfully!';

    this.applicationForm.reset();

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.applicationForm.get(
      'professionalInformation.experienceType'
    )?.setValue('Fresher');

    this.router.navigate(['/applications']);

  }

  // Reset Form

  resetForm(): void {

    this.applicationForm.reset();

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.applicationForm.get(
      'professionalInformation.experienceType'
    )?.setValue('Fresher');

  }

  ngOnDestroy(): void {
    this.experienceSubscription?.unsubscribe();
  }

}
