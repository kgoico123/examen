import { Component, ViewChild, OnInit } from '@angular/core';
import { Family } from '../../model/family';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FamilyService } from '../../services/family-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-family',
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
  templateUrl: './family-component.html',
  styleUrl: './family-component.css',
})
export class FamilyComponent implements OnInit {
  dataSource: MatTableDataSource<Family>;
  columnsDefinitions = [
    { def: 'idFamily', label: 'idFamily', hide: true },
    { def: 'name', label: 'name', hide: false },
    { def: 'description', label: 'description', hide: false },
    { def: 'actions', label: 'actions', hide: false },
  ];

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  constructor(
    private familyService: FamilyService,
    private _snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.familyService.findAll().subscribe(data => this.createTable(data));
    this.familyService.getFamilyChange().subscribe(data => this.createTable(data));
    this.familyService.getMessageChange().subscribe(data =>
      this._snackBar.open(data, 'INFO', {
        duration: 2000,
        horizontalPosition: 'right',
        verticalPosition: 'bottom'
      })
    );
  }

  createTable(data: Family[]) {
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
    this.familyService.delete(id)
      .pipe(switchMap(() => this.familyService.findAll()))
      .subscribe(data => {
        this.familyService.setFamilyChange(data);
        this.familyService.setMessageChange('FAMILY DELETED!');
      });
  }
}
