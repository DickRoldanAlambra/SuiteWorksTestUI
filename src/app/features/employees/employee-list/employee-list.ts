import { AfterViewInit, OnInit, Component, ViewChild } from '@angular/core';

import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { EmployeeService } from '../../../services/employee';
import { Employee } from '../../../models/employee';

import { MatDialog } from '@angular/material/dialog';
import { EmployeeForm } from '../employee-form/employee-form';

import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';

@Component({
  standalone: true,
  selector: 'app-employee-list',
  imports: [MatTableModule, MatPaginatorModule, MatInputModule, MatFormFieldModule, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['name', 'email', 'positionName', 'departmentName', 'dateHired', 'actions'];
  dataSource = new MatTableDataSource<Employee>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(private dialog: MatDialog, private EmployeeService: EmployeeService) { }

  ngOnInit() {
    this.loadEmployees();
  }

  ngAfterViewInit() {
    // Initialization logic if needed
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  loadEmployees(): void {
    this.EmployeeService.getEmployees().subscribe({

      next: (employees) => {
        this.dataSource.data = employees;
      },

      error: (err) => {
        console.error('Failed to load employees', err);
      }

    });
  }

  openEmployeeDialog(employee?: any) {
    const dialogRef = this.dialog.open(EmployeeForm, {

      width: '600px',

      disableClose: true,

      data: employee

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.loadEmployees();

      }

    });
  }

  deleteEmployee(employee: Employee) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '400px',
      data: {
        title: 'Confirm Delete',
        message: `Are you sure you want to delete ${employee.name}?`,
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.EmployeeService.deleteEmployee(employee.id).subscribe({
          next: () => {
            this.loadEmployees();
          },

          error: (err) => {
            console.error('Failed to delete employee', err);
          }

        });
      }
    });
  }
}
