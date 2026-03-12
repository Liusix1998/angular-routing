import { Component, OnInit } from '@angular/core';
import { ProductModel } from '../product-model';
import { ProductService } from '../product-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product!: ProductModel | any;
  id: number | any;

  constructor(
    private productService: ProductService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.params['id'];
    let products = this.productService.getProducts();
    this.product = products.find((p) => p.productID == this.id);
  }

  onBack(): void {
    this.router.navigate(['product']);
  }
}
