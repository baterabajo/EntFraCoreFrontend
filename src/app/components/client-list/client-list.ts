import { Component, inject, ViewChild, AfterViewInit, signal, effect, OnInit } from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
//import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

import {
  MatDialog,
  //   MatDialogActions,
  //   MatDialogClose,
  //   MatDialogContent,
  //   MatDialogTitle,
} from '@angular/material/dialog';

import { GetClientResponse } from '../../interfaces/client';
import { ClientService } from '../../services/client-service';
import { ClientAddEdit } from '../client-add-edit/client-add-edit';

@Component({
  imports: [
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  selector: 'app-client-list',
  styleUrl: './client-list.scss',
  templateUrl: './client-list.html',
})

//export class ClientList implements AfterViewInit, OnInit {
export class ClientList implements OnInit, AfterViewInit {
  readonly dialog = inject(MatDialog);

  protected displayedColumns: string[] = ['id', 'name', 'action'];
  protected dataSource = new MatTableDataSource<GetClientResponse>([]);
  //protected paginator = ViewChild(MatPaginator);
  protected clientService = inject(ClientService);
  protected clientList = signal<GetClientResponse[]>([]);

  @ViewChild(MatPaginator)
  protected paginator!: MatPaginator;

  constructor() {
    effect(() => {
      this.dataSource.data = this.clientList();
    });
  }
  private loadClients() {
    this.clientService.getClients().subscribe({
      next: (data) => this.clientList.set(data),
      //next: (data) => console.log(data),
      error: (error) => {
        console.error('Error fetching clients:', error);
        this.clientList.set([]);
      },
    });
  }

  ngOnInit(): void {
    this.loadClients();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openCreateModal() {
    const dialogRef = this.dialog.open(ClientAddEdit, {
      width: '600px',
      height: 'auto',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadClients();
      } else {
        console.log('Modal closed without result');
      }
    });
  }

  openEditModal(id: number) {
    const dialogRef = this.dialog.open(ClientAddEdit, {
      width: '400px',
      height: 'auto',
      disableClose: true,
      data: { idClient: id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadClients();
      } else {
        console.log('Modal closed without result');
      }
    });
  }

  deleteClient(id: number) {
    if (confirm('Are you sure you want to delete this client?')) {
      this.clientService.deleteClient(id).subscribe({
        next: () => {
          console.log(`Client with ID ${id} deleted successfully.`);
          this.loadClients(); // Refresh the list after deletion
        },
        error: (error) => {
          console.error(`Error deleting client with ID ${id}:`, error);
        },
      });
    }
  }
}
