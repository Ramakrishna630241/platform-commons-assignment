import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../../../core/services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
})
export class ProductFormComponent implements OnInit {
  fb = inject(FormBuilder);
  productService = inject(ProductService);
  editingProduct: any = null;

  router = inject(Router);

  form = this.fb.group({
    title: ['', Validators.required],
    category: ['', Validators.required],
    price: ['', Validators.required],
    stock: ['', Validators.required],
  });

  save() {
    if (this.form.invalid) return;

    if (this.editingProduct) {
      this.productService.updateProduct({
        ...this.editingProduct,

        ...this.form.value,
      });

      localStorage.removeItem('editProduct');
    } else {
      this.productService.addProduct(this.form.value);
    }

    this.router.navigate(['/admin/products']);
  }
  ngOnInit() {
    const product = localStorage.getItem('editProduct');

    if (!product) return;

    this.editingProduct = JSON.parse(product);

    this.form.patchValue(this.editingProduct);
  }
}
