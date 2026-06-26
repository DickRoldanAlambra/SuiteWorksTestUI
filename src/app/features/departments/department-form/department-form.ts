import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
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

import { DepartmentService } from '../../../services/department';

@Component({
  selector: 'app-department-form',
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
  templateUrl: './department-form.html',
  styleUrl: './department-form.css',
})
export class DepartmentForm implements OnInit {
  departments: any[] = [];
  departmentForm!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private departmentService: DepartmentService,

    private dialogRef: MatDialogRef<DepartmentForm>,

    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.departmentForm = this.fb.group({

      departmentName: ['', Validators.required],

      description: ['', Validators.required],

      isActive: ['Active']

    });

    if (this.data) {
      this.departmentForm.patchValue(this.data);
    }

    this.loadDepartments();

    if (this.data) {

      this.departmentForm.patchValue(this.data);

    }

  }

  loadDepartments() {

    this.departmentService.getDepartments().subscribe(res => {

      this.departments = res;

    });

  }

  save() {

    if (this.departmentForm.invalid)
      return;

    if (this.data) {

      this.departmentService
        .updateDepartment(this.data.id, this.departmentForm.value)
        .subscribe(() => this.dialogRef.close(true));

    }
    else {

      this.departmentService
        .createDepartment(this.departmentForm.value)
        .subscribe(() => this.dialogRef.close(true));

    }

  }

  close() {

    this.dialogRef.close();

  }
}
