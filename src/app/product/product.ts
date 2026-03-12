import { Component, OnInit } from '@angular/core';
import { ProductModel } from '../product-model';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{
  products!: ProductModel[];

  constructor(private productService: ProductService){}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
  }
}
