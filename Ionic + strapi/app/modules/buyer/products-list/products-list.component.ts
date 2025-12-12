import { Component } from '@angular/core';
import {Storage} from '@ionic/storage';
import {ActivatedRoute, Router} from '@angular/router';
import {ViewWillEnter} from '@ionic/angular';
import {Product} from '../../../interfacces/product';
import {ProductService} from '../../../services/product.service';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss'],
})
export class ProductsListComponent implements ViewWillEnter {
  products: Product[] = [];
  subcategory: string;
  selectedProducts: {productId: number, count: number, price: number, market: number}[] = [];
  totalPrice = 0;
  subId: string;

  constructor(
      private storage: Storage,
      private route: ActivatedRoute,
      private router: Router,
      private productService: ProductService
  ) { }

  ionViewWillEnter() {
    this.subId = this.route.snapshot.paramMap.get('subcategory');

    this.getProductsList(this.subId);
  }

  async getProductsList(id) {
    const products = await this.productService.allByCategory(id);

    if (products && products.length) {
      this.subcategory = products[0].subcategory.title;
      this.products = products;
    }
  }

  async productsSelect(e) {
    this.selectedProducts.push(e);
    this.selectedProducts = this.selectedProducts.reverse().filter(
        (thing, i, arr) => arr.findIndex(t => t.productId === thing.productId) === i
    ).filter(val => val.count);

    this.totalPrice = 0;
    this.selectedProducts.map(item => {
      this.totalPrice += item.price * item.count;
    });

    await this.storage.set('cart', this.selectedProducts);
  }

  async toMarketLocation() {
    await this.storage.set('cart', this.selectedProducts);
    this.router.navigate(['/buyer/market-select/' + this.subId]);
  }
}
