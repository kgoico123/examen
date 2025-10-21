import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Laboratory } from '../../../model/laboratory';
import { CommonModule } from '@angular/common';
import { LaboratoryService } from '../../../services/laboratory-service';

@Component({
  selector: 'app-laboratory-edit-component',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
  ],
  templateUrl: './laboratory-edit-component.html',
  styleUrl: './laboratory-edit-component.css',
})
export class LaboratoryEditComponent {
  form: FormGroup;
  id: number;
  isEdit: boolean;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private laboratoryService: LaboratoryService
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      idLaboratory: new FormControl(),
      name: new FormControl('', { nonNullable: true }),
      address: new FormControl(''),
      phone: new FormControl(''),
      email: new FormControl(''),
    });
    this.route.params.subscribe((data) => {
      this.id = data['id'];
      this.isEdit = data['id'] != null;
      if (this.isEdit) {
        this.laboratoryService.findAll().subscribe((laboratories) => {
          const laboratory = laboratories.find((l) => l.idLaboratory === this.id);
          if (laboratory) {
            this.form = new FormGroup({
              idLaboratory: new FormControl(laboratory.idLaboratory),
              name: new FormControl(laboratory.name),
              address: new FormControl(laboratory.address),
              phone: new FormControl(laboratory.phone),
              email: new FormControl(laboratory.email),
            });
          }
        });
      }
    });
  }

  onSave() {
    const laboratory: Laboratory = {
      idLaboratory: this.form.value['idLaboratory'],
      name: this.form.value['name'],
      address: this.form.value['address'],
      phone: this.form.value['phone'],
      email: this.form.value['email'],
    };
    if (this.isEdit) {
      this.laboratoryService.update(laboratory).subscribe(() => {
        this.laboratoryService.findAll().subscribe((data) => {
          this.laboratoryService.setLaboratoryChange(data);
          this.laboratoryService.setMessageChange('LABORATORY UPDATED!');
          this.router.navigate(['pages/laboratory']);
        });
      });
    } else {
      this.laboratoryService.save(laboratory).subscribe(() => {
        this.laboratoryService.findAll().subscribe((data) => {
          this.laboratoryService.setLaboratoryChange(data);
          this.laboratoryService.setMessageChange('LABORATORY CREATED!');
          this.router.navigate(['pages/laboratory']);
        });
      });
    }
  }

  onCancel() {
    this.router.navigate(['pages/laboratory']);
  }
}
