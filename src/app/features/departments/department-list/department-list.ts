import { AfterViewInit, OnInit, Component, ViewChild } from '@angular/core';

import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { DepartmentService } from '../../../services/department';
import { Department } from '../../../models/department';

import { MatDialog } from '@angular/material/dialog';
import { DepartmentForm } from '../department-form/department-form';

import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';



@Component({
  selector: 'app-department-list',
  imports: [MatTableModule, MatPaginatorModule, MatInputModule, MatFormFieldModule, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './department-list.html',
  styleUrl: './department-list.css',
})
export class DepartmentList implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['departmentName', 'description', 'isActive', 'actions'];
  dataSource = new MatTableDataSource<Department>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(private dialog: MatDialog, private DepartmentService: DepartmentService) { }

  ngOnInit() {
    this.loadDepartments();
  }

  ngAfterViewInit() {
    // Initialization logic if needed
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  loadDepartments(): void {
    this.DepartmentService.getDepartments().subscribe({

      next: (departments) => {
        this.dataSource.data = departments;
      },

      error: (err) => {
        console.error('Failed to load departments', err);
      }

    });
  }

  openDepartmentDialog(department?: any) {
    const dialogRef = this.dialog.open(DepartmentForm, {

      width: '600px',

      disableClose: true,

      data: department

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.loadDepartments();

      }

    });
  }

  deleteDepartment(department: Department) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '400px',
      data: {
        title: 'Confirm Delete',
        message: `Are you sure you want to delete ${department.departmentName}?`,
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.DepartmentService.deleteDepartment(department.id).subscribe({
          next: () => {
            this.loadDepartments();
          },

        error: (err) => {
          console.error('Failed to delete department', err);
        }

        });
      }
    });
  }
}
