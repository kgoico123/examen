import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Category } from '../../../model/category';
import { CategoryService } from '../../../services/category-service';

@Component({
  selector: 'app-category-edit-component',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
  ],
  templateUrl: './category-edit-component.html',
  styleUrl: './category-edit-component.css',
})
export class CategoryEditComponent {
  form: FormGroup;
  id: number;
  isEdit: boolean;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.form = new FormGroup({
      idCategory: new FormControl(),
      name: new FormControl(''),
      description: new FormControl(''),
    });
    this.route.params.subscribe((data) => {
      this.id = data['id'];
      this.isEdit = data['id'] != null;
      if (this.isEdit) {
        this.categoryService.findAll().subscribe((categories) => {
          const category = categories.find((c) => c.idCategory === this.id);
          if (category) {
            this.form = new FormGroup({
              idCategory: new FormControl(category.idCategory),
              name: new FormControl(category.name),
              description: new FormControl(category.description),
            });
          }
        });
      }
    });
  }

  persist() {
    const category: Category = {
      idCategory: this.form.value['idCategory'],
      name: this.form.value['name'],
      description: this.form.value['description'],
    };
    if (this.isEdit) {
      this.categoryService.update(category).subscribe(() => {
        this.categoryService.findAll().subscribe((data) => {
          this.categoryService.setCategoryChange(data);
          this.categoryService.setMessageChange('CATEGORY UPDATED!');
          this.router.navigate(['pages/category']);
        });
      });
    } else {
      this.categoryService.save(category).subscribe(() => {
        this.categoryService.findAll().subscribe((data) => {
          this.categoryService.setCategoryChange(data);
          this.categoryService.setMessageChange('CATEGORY CREATED!');
          this.router.navigate(['pages/category']);
        });
      });
    }
  }
}
