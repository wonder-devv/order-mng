import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {ProductService} from '../../../../services/product.service';
import {Product} from '../../../../interfacces/product';

@Component({
  selector: 'app-popular-products',
  templateUrl: './popular-products.component.html',
  styleUrls: ['./popular-products.component.scss'],
})
export class PopularProductsComponent implements OnInit {
  @Output() onselect = new EventEmitter<any>();
  products: Product[] = [];

  constructor(
      private productService: ProductService
  ) { }

  async ngOnInit() {
    this.products = await this.productService.mostFrequently();
  }

  reorder() {
    this.onselect.emit();
  }
}
