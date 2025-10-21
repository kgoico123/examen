import { Component, ViewChild, OnInit } from '@angular/core';
import { Laboratory } from '../../model/laboratory';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LaboratoryService } from '../../services/laboratory-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-laboratory',
  standalone: true,
  imports: [
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatSortModule,
    RouterOutlet,
    RouterLink,
  ],
  templateUrl: './laboratory-component.html',
  styleUrl: './laboratory-component.css',
})
export class LaboratoryComponent implements OnInit {
  dataSource: MatTableDataSource<Laboratory>;
  columnsDefinitions = [
    { def: 'idLaboratory', label: 'ID', hide: true },
    { def: 'name', label: 'Name', hide: false },
    { def: 'address', label: 'Address', hide: false },
    { def: 'phone', label: 'Phone', hide: false },
    { def: 'email', label: 'Email', hide: false },
    { def: 'actions', label: 'Actions', hide: false },
  ];

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  constructor(
    private laboratoryService: LaboratoryService,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.laboratoryService.findAll().subscribe(data => this.createTable(data));
    this.laboratoryService.getLaboratoryChange().subscribe(data => this.createTable(data));
    this.laboratoryService.getMessageChange().subscribe(data =>
      this._snackBar.open(data, 'INFO', {
        duration: 2000,
        horizontalPosition: 'right',
        verticalPosition: 'bottom'
      })
    );
  }

  createTable(data: Laboratory[]) {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  getDisplayedColumns() {
    return this.columnsDefinitions.filter((cd) => !cd.hide).map((cd) => cd.def);
  }

  applyFilter(e: any) {
    this.dataSource.filter = e.target.value.trim();
  }

  delete(id: number) {
    this.laboratoryService.delete(id)
      .pipe(switchMap(() => this.laboratoryService.findAll()))
      .subscribe(data => {
        this.laboratoryService.setLaboratoryChange(data);
        this.laboratoryService.setMessageChange('LABORATORY DELETED!');
      });
  }
}
