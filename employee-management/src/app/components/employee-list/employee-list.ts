import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../model/employee.model';



@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {

  employees: Employee[] = [

    {
      id: 1,
      name: 'Phaneendra',
      email: 'phani@gmail.com',
      department: 'AI & DS',
      designation: 'Developer',
      salary: 35000
    },

    {
      id: 2,
      name: 'Rahul',
      email: 'rahul@gmail.com',
      department: 'IT',
      designation: 'Frontend Developer',
      salary: 30000
    },

    {
      id: 3,
      name: 'Kiran',
      email: 'kiran@gmail.com',
      department: 'CSE',
      designation: 'Backend Developer',
      salary: 40000
    },

    {
      id: 4,
      name: 'Suresh',
      email: 'suresh@gmail.com',
      department: 'HR',
      designation: 'HR Manager',
      salary: 45000
    },

    {
      id: 5,
      name: 'Arjun',
      email: 'arjun@gmail.com',
      department: 'Testing',
      designation: 'Software Tester',
      salary: 32000
    }

  ];

}
