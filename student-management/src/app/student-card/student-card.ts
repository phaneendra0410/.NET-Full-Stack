import { StudentData } from './../../Model/StudentModel';

import { StudentType } from '../../types/StudentType';
import { Component, inject } from '@angular/core';


@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [],
  styleUrl: './student-card.css',
  templateUrl: './student-card.html',
})
export class StudentCard {


  students: StudentType[] = StudentData;
  viewDetails(student: StudentType) {

    alert(
      "Student Name: " + student.Name +
      "\nRoll Number: " + student.RollNo +
      "\nDepartment: " + student.Department +
      "\nGrade: " + student.Grade
    );

  }

}
