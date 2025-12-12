import {Component, Input, OnInit} from '@angular/core';
import { Product } from 'src/app/interfacces/product';
import { ProductService } from 'src/app/services/product.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-product-item',
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.scss'],
})
export class ProductItemComponent implements OnInit {
  @Input() noCheck = false;
  @Input() set ItemShop(value){
    if(value){
      this.getData(value);
    }
  }

  quantity: number;
  productName: string;
  cost: number;
  weight: string;
  picture: string;
  currency: string;

  constructor(private productService: ProductService) { }

  ngOnInit() {
  }

  async getData(value){
    const product: Product = await this.productService.one(value.productId);
    this.quantity = value.quantity;
    this.productName = product.title;
    this.cost = product.price;
    this.weight = product.weight;
    this.currency = product.currency;
    this.picture = product.poster ? `${environment.apiUrl}${product.poster.url}`: '';
  }
}
