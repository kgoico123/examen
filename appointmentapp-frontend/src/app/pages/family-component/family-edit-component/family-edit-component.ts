import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Family } from '../../../model/family';
import { FamilyService } from '../../../services/family-service';

@Component({
  selector: 'app-family-edit-component',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
  ],
  templateUrl: './family-edit-component.html',
  styleUrl: './family-edit-component.css',
})
export class FamilyEditComponent {
  form: FormGroup;
  id: number;
  isEdit: boolean;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private familyService: FamilyService
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      idFamily: new FormControl(),
      name: new FormControl(''),
      description: new FormControl(''),
    });
    this.route.params.subscribe((data) => {
      this.id = data['id'];
      this.isEdit = data['id'] != null;
      if (this.isEdit) {
        this.familyService.findAll().subscribe(families => {
          const family = families.find(f => f.idFamily === this.id);
          if (family) {
            this.form = new FormGroup({
              idFamily: new FormControl(family.idFamily),
              name: new FormControl(family.name),
              description: new FormControl(family.description),
            });
          }
        });
      }
    });
  }

  persist() {
    const family: Family = {
      idFamily: this.form.value['idFamily'],
      name: this.form.value['name'],
      description: this.form.value['description'],
    };
    if (this.isEdit) {
      this.familyService.update(family).subscribe(() => {
        this.familyService.findAll().subscribe(data => {
          this.familyService.setFamilyChange(data);
          this.familyService.setMessageChange('FAMILY UPDATED!');
          this.router.navigate(['pages/family']);
        });
      });
    } else {
      this.familyService.save(family).subscribe(() => {
        this.familyService.findAll().subscribe(data => {
          this.familyService.setFamilyChange(data);
          this.familyService.setMessageChange('FAMILY CREATED!');
          this.router.navigate(['pages/family']);
        });
      });
    }
  }
}
