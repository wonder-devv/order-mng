import { Component } from '@angular/core';
import {Market} from '../../../interfacces/market';
import {ViewWillEnter} from '@ionic/angular';
import {Storage} from '@ionic/storage';
import {ActivatedRoute, Router} from '@angular/router';
import {CategoryService} from '../../../services/category.service';
import {ProductService} from '../../../services/product.service';
import {Product} from '../../../interfacces/product';

@Component({
  selector: 'app-market-products',
  templateUrl: './market-products.component.html',
  styleUrls: ['./market-products.component.scss'],
})
export class MarketProductsComponent implements ViewWillEnter {
  market: Market;
  categoryTitle: string;
  products: Product[];
  selectedProducts: {productId: number, count: number, price: number}[] = [];
  totalPrice = 0;

  constructor(
      private storage: Storage,
      private route: ActivatedRoute,
      private categoryService: CategoryService,
      private productService: ProductService,
      private router: Router,
  ) { }

  ionViewWillEnter() {
    this.getMarket();
    this.getSubcategory();
    this.getProducts();
  }

  async getMarket() {
    const markets = await this.storage.get('markets');
    const marId = this.route.snapshot.paramMap.get('market');

    this.market = markets.find(item => item.id === Number(marId));
  }

  async getSubcategory() {
    const subId = this.route.snapshot.paramMap.get('subcategory');

    if (subId) {
      const category = await this.categoryService.getSubcategory(subId);

      this.categoryTitle = category.title;
    }
  }

  async getProducts() {
    const subId = this.route.snapshot.paramMap.get('subcategory');
    const marId = this.route.snapshot.paramMap.get('market');

    this.products = subId ? await this.productService.allByMarketAndCategory(marId, subId) :
                            await this.productService.allByMarket(marId);
  }

  productsSelect(e) {
    this.selectedProducts.push(e);
    this.selectedProducts = this.selectedProducts.reverse().filter(
        (thing, i, arr) => arr.findIndex(t => t.productId === thing.productId) === i
    );

    this.totalPrice = 0;
    this.selectedProducts.map(item => {
      this.totalPrice += item.price * item.count;
    });
  }

  async toCart() {
    let cart = await this.storage.get('cart');

    if (cart) {

      this.selectedProducts.push(...cart);
      cart = this.selectedProducts.filter(
          (thing, i, arr) => arr.findIndex(t => t.productId === thing.productId) === i
      );

      this.storage.set('cart', cart);
    } else{
      this.storage.set('cart', this.selectedProducts);
    }

    this.router.navigate(['/buyer/cart']);
  }
}
