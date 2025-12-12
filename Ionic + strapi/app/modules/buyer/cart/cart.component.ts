import { Component, OnInit } from '@angular/core';
import {AlertController, ViewWillEnter} from '@ionic/angular';
import {Storage} from '@ionic/storage';
import * as moment from 'moment';
import {Market} from '../../../interfacces/market';
import {OrderService} from '../../../services/order.service';
import {AccountService} from '../../../services/account.service';
import {Router} from '@angular/router';
import {CustomProductService} from '../../../services/custom-product.service';
import {AlertService} from '../../../services/alert.service';
import {AddressService} from '../../../services/address.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss'],
})
export class CartComponent implements OnInit, ViewWillEnter {
  productsData: any[] = [];
  market: Market;
  deliveryTime = 'ASAP';
  addressValue: string;
  tip = 0;
  orderNumber: number;
  total: number;
  orderSummary: number;
  customProducts = [];
  deposit = '';
  orders;
  from = 'Locale market';

  constructor(
      private storage: Storage,
      private orderService: OrderService,
      private accountService: AccountService,
      private alertController: AlertController,
      private router: Router,
      private customProductService: CustomProductService,
      private alertService: AlertService,
      private addressService: AddressService
  ) { }

  ngOnInit() {}

  ionViewWillEnter() {
    this.init();
  }

  init() {
    this.cartInit();
    this.addressInit();
    this.getOrderNumber();
    this.customProductsInit();
    this.getFrom();
  }

  async cartInit() {
    const cart = await this.storage.get('cart');
    const orders = await this.storage.get('order');

    if (orders) { this.orders = orders; }

    if (cart) {
      const products = await this.storage.get('products');

      this.productsData = [];
      cart.map(data => {
        const product = products.find(v => v.id === data.productId);
        if (product) {
          this.productsData.push({product, count: data.count});
        }
      });
      this.getTotalPrice();

      if (this.productsData.length){
        this.market = this.productsData[0].product.market;
      }
    }
  }

  async addressInit() {
    const user = await this.storage.get('user');
    const addresses = await this.addressService.allByUser(user.id);
    let address = addresses.find(item => item.is_primary);

    if (addresses && addresses.length) {
      if (!address) {  address = addresses[0]; }
      this.addressValue = `${address.name} - ${address.city}, ${address.street} ${address.house} `;
    } else{
      this.alertService.addressNotFoundAlert();
    }
  }

  async getOrderNumber() {
    const count = await this.orderService.count();
    this.orderNumber = count + 1;
  }

  async changeProductData(e) {
    this.productsData = this.productsData.map(data => {
      if (data.product.id === e.productId){
        data.count = e.count;
      }
      return data;
    }).filter(data => data.count > 0);
    await this.storage.set('cart', this.productsData);
    this.getTotalPrice();
  }

  getTotalPrice() {
    this.orderSummary = 0;
    this.total = 0;
    this.productsData.map(data => {
      this.orderSummary += data.count * data.product.price;
    });

    this.total = this.orderSummary + this.tip;
  }

  tipChange(e) {
    this.tip = Number(e.detail.value);
    this.total = this.orderSummary + this.tip;
  }

  async submit() {
    const user = this.accountService.userValue;
    const customProducts = [];
    let partnerProducts = [];

    if (this.productsData) {
      partnerProducts = this.productsData.map(data => {
        return {count: data.count, productId: data.product.id, type: 'partner'};
      });
    }

    if (this.customProducts && this.customProducts.length) {
      for (const item of this.customProducts) {
        const data = await this.customProductService.createOne({title: item.title});
        customProducts.push({productId: data.id, title: data.title, count: item.count, type: 'custom'});
      }
    }

    this.orderService.create({
      buyer: user.id,
      status: 'opened',
      picker: null,
      total_price: this.total,
      tips: this.tip,
      product_address: this.from,
      delivery_time: this.deliveryTime,
      productsList: [...partnerProducts, ...customProducts]
    }).then(async () => {
      this.addedAlert();
      this.storage.remove('cart');
      this.storage.remove('custom_products');
      this.productsData = [];
      this.customProducts = [];
      this.market = null;
      this.total = null;
      this.orderSummary = null;
      this.deliveryTime = 'ASAP';
      this.orderNumber = null;
    });
  }


  async addedAlert() {
    const alert = await this.alertController.create({
      cssClass: 'myCartModal',
      mode: 'md',
      message: ` <hr>
            <img src="assets/img/svg/check-green.svg" alt="check">
            <p>Your order has been added</p>
            <div class="group">
            <div><p>Order number</p> <span>${this.orderNumber}</span></div>
            <div><p>Delivery time</p> <span>${this.deliveryTime !== 'ASAP' ?
                    moment(this.deliveryTime).calendar() : 'ASAP'}</span></div>
            </div>
        `,
      buttons: [
        {
          text: 'Track my order',
          handler: () => {
            this.router.navigate(['/buyer/history']);
          }
        }, {
          text: 'keep on shopping',
          handler: () => {
            this.router.navigate(['/buyer']);
          }
        }
      ]
    });
    await alert.present();
  }

  async customProductsInit() {
    const customProducts = await this.storage.get('custom_products');
    if (customProducts) {
      this.customProducts = customProducts;
    }
  }

  getCustomProducts(e) {
    this.storage.set('custom_products', e.products);
    this.deposit = e.deposit;
    if (!e.products.length) {
      this.customProducts = [];
    }
  }

  async getFrom()  {
    const data = await this.storage.get('cart-from');
    if (data) {this.from = data; }
  }
}
