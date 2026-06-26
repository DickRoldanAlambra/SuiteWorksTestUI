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

import { PositionService } from '../../../services/position';

@Component({
  selector: 'app-position-form',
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
  templateUrl: './position-form.html',
  styleUrl: './position-form.css',
})
export class PositionForm implements OnInit {
  positions: any[] = [];
  positionForm!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private positionService: PositionService,

    private dialogRef: MatDialogRef<PositionForm>,

    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.positionForm = this.fb.group({

      positionName: ['', Validators.required],

      description: ['', Validators.required],

      isActive: ['Active']

    });

    if (this.data) {
      this.positionForm.patchValue(this.data);
    }

    this.loadPositions();

    if (this.data) {

      this.positionForm.patchValue(this.data);

    }

  }

  loadPositions() {

    this.positionService.getPositions().subscribe(res => {

      this.positions = res;

    });

  }

  save() {

    if (this.positionForm.invalid)
      return;

    if (this.data) {

      this.positionService
        .updatePosition(this.data.id, this.positionForm.value)
        .subscribe(() => this.dialogRef.close(true));

    }
    else {

      this.positionService
        .createPosition(this.positionForm.value)
        .subscribe(() => this.dialogRef.close(true));

    }

  }

  close() {

    this.dialogRef.close();

  }
}
