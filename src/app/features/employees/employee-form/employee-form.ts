import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder,FormGroup , Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { EmployeeService } from '../../../services/employee';
import { DepartmentService } from '../../../services/department';
import { PositionService } from '../../../services/position';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,

    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {
  departments: any[] = [];
  positions: any[] = [];
  employeeForm!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private positionService: PositionService,

    private dialogRef: MatDialogRef<EmployeeForm>,

    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.employeeForm = this.fb.group({

      name: ['', Validators.required],

      email: ['', [Validators.required, Validators.email]],

      departmentId: ['', Validators.required],

      positionId: ['', Validators.required],

      dateHired: ['', Validators.required]

    });

    this.loadDepartments();
    this.loadPositions();

    if (this.data) {

      this.employeeForm.patchValue(this.data);

    }

  }

  loadDepartments() {

    this.departmentService.getActiveDepartments().subscribe(res => {

      this.departments = res;

    });

  }

  loadPositions() {

    this.positionService.getActivePositions().subscribe(res => {

      this.positions = res;

    });

  }

  save() {

    if (this.employeeForm.invalid)
      return;

    if (this.data) {

      this.employeeService
        .updateEmployee(this.data.id, this.employeeForm.value)
        .subscribe(() => this.dialogRef.close(true));

    }
    else {

      this.employeeService
        .createEmployee(this.employeeForm.value)
        .subscribe(() => this.dialogRef.close(true));

    }

  }

  close() {

    this.dialogRef.close();

  }
}