import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../../../model/product';
import { ProductService } from '../../../services/product-service';
import { CategoryService } from '../../../services/category-service';
import { FamilyService } from '../../../services/family-service';
import { LaboratoryService } from '../../../services/laboratory-service';
import { Category } from '../../../model/category';
import { Family } from '../../../model/family';
import { Laboratory } from '../../../model/laboratory';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-product-edit-component',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
  ],
  templateUrl: './product-edit-component.html',
  styleUrl: './product-edit-component.css',
})
export class ProductEditComponent {
  form: FormGroup;
  id: number;
  isEdit: boolean;
  categories: Category[] = [];
  families: Family[] = [];
  laboratories: Laboratory[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private categoryService: CategoryService,
    private familyService: FamilyService,
    private laboratoryService: LaboratoryService,
    private router: Router
  ) {}

  // Convierte string 'yyyy-MM-dd' a Date para el datepicker
  private parseDate(dateString: string | null): Date | null {
    if (!dateString) return null;
    const parts = dateString.split('-');
    if (parts.length === 3) {
      return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    }
    return null;
  }

  // Convierte Date a string 'yyyy-MM-dd' para enviar al backend
  private formatDate(date: Date | null): string | null {
    if (!date) return null;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      idProduct: new FormControl(),
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      description: new FormControl('', [Validators.required]),
      presentation: new FormControl('', [Validators.required]),
      unitPrice: new FormControl(0, [Validators.required, Validators.min(0.01)]),
      stock: new FormControl(0, [Validators.required, Validators.min(0)]),
      expired: new FormControl<Date | null>(null, [Validators.required]),
      idCategory: new FormControl(null, [Validators.required]),
      idFamily: new FormControl(null, [Validators.required]),
      idLaboratory: new FormControl(null, [Validators.required]),
    });

    // Cargar las listas desplegables
    this.categoryService.findAll().subscribe(data => this.categories = data);
    this.familyService.findAll().subscribe(data => this.families = data);
    this.laboratoryService.findAll().subscribe(data => this.laboratories = data);

    this.route.params.subscribe((data) => {
      this.id = data['id'];
      this.isEdit = data['id'] != null;
      this.initForm();
    });
  }

  initForm() {
    if (this.isEdit) {
      this.productService.findById(this.id).subscribe((data) => {
        this.form = new FormGroup({
          idProduct: new FormControl(data.idProduct),
          name: new FormControl(data.name, [Validators.required, Validators.minLength(3)]),
          description: new FormControl(data.description, [Validators.required]),
          presentation: new FormControl(data.presentation, [Validators.required]),
          unitPrice: new FormControl(data.unitPrice, [Validators.required, Validators.min(0.01)]),
          stock: new FormControl(data.stock, [Validators.required, Validators.min(0)]),
          expired: new FormControl(this.parseDate(data.expired), [Validators.required]),
          idCategory: new FormControl(data.category?.idCategory || null, [Validators.required]),
          idFamily: new FormControl(data.family?.idFamily || null, [Validators.required]),
          idLaboratory: new FormControl(data.laboratory?.idLaboratory || null, [Validators.required]),
        });
      });
    }
  }

  persist() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const product: Product = new Product();
    product.name = this.form.value['name'];
    product.description = this.form.value['description'];
    product.presentation = this.form.value['presentation'];
    product.unitPrice = this.form.value['unitPrice'];
    product.stock = this.form.value['stock'];
    product.expired = this.formatDate(this.form.value['expired']);
    
    // Asignar las relaciones
    if (this.form.value['idCategory']) {
      product.category = { idCategory: this.form.value['idCategory'] } as Category;
    }
    if (this.form.value['idFamily']) {
      product.family = { idFamily: this.form.value['idFamily'] } as Family;
    }
    if (this.form.value['idLaboratory']) {
      product.laboratory = { idLaboratory: this.form.value['idLaboratory'] } as Laboratory;
    }

    if(this.isEdit){
      // UPDATE - incluye el ID solo para edición
      product.idProduct = this.form.value['idProduct'];
      this.productService.update(this.id, product).subscribe(() => {
        this.productService.findAll().subscribe( data => {
          this.productService.setProductChange(data);
          this.productService.setMessageChange('PRODUCT UPDATED!');
        })
        this.router.navigate(['pages/product']);
      });
    }else{
      // SAVE - NO incluye idProduct para creación
      this.productService.save(product)
        .pipe(switchMap( () => this.productService.findAll()))
        .subscribe( data => {
          this.productService.setProductChange(data);
          this.productService.setMessageChange('PRODUCT CREATED!');
          this.router.navigate(['pages/product']);
        });
    }
  }
}
