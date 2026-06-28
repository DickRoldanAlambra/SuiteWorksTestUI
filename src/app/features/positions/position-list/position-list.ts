import { AfterViewInit, OnInit, Component, ViewChild } from '@angular/core';

import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';

import { PositionService } from '../../../services/position';
import { Position } from '../../../models/position';
import { PositionForm } from '../position-form/position-form';

import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';


@Component({
  selector: 'app-position-list',
  imports: [MatTableModule, MatPaginatorModule, MatInputModule, MatFormFieldModule, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './position-list.html',
  styleUrl: './position-list.css',
})
export class PositionList implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['positionName', 'description', 'isActive', 'actions'];
  dataSource = new MatTableDataSource<Position>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  constructor(private dialog: MatDialog, private PositionService: PositionService) { }

  ngOnInit() {
    this.loadPositions();
  }

  ngAfterViewInit() {
    // Initialization logic if needed
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  loadPositions(): void {
    this.PositionService.getPositions().subscribe({

      next: (positions) => {
        this.dataSource.data = positions;
      },

      error: (err) => {
        console.error('Failed to load positions', err);
      }

    });
  }

  openPositionDialog(position?: any) {
    const dialogRef = this.dialog.open(PositionForm, {

      width: '600px',

      disableClose: true,

      data: position

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.loadPositions();

      }

    });
  }

  deletePosition(position: Position) {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '400px',
      data: {
        title: 'Confirm Delete',
        message: `Are you sure you want to delete ${position.positionName}?`,
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.PositionService.deletePosition(position.id).subscribe({
          next: () => {
            this.loadPositions();
          },

        error: (err) => {
          console.error('Failed to delete position', err);
        }

        });
      }
    });
  }
}