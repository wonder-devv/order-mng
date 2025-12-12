import { Component } from '@angular/core';
import {Storage} from '@ionic/storage';
import {OrderService} from '../../../services/order.service';
import {AccountService} from '../../../services/account.service';
import {AlertController, ViewWillEnter} from '@ionic/angular';
import {CustomProductService} from '../../../services/custom-product.service';
import {ActivatedRoute, Router} from '@angular/router';
import * as moment from 'moment';
import {AddressService} from '../../../services/address.service';

@Component({
  selector: 'app-anywhere',
  templateUrl: './anywhere.component.html',
  styleUrls: ['./anywhere.component.scss'],
})
export class AnywhereComponent implements ViewWillEnter {
  addressTo: string;
  from = 'Locale market';
  disableAddress = false;
  tip = 0;
  cost = '50.00';
  customProducts = [];
  orderNumber: number;
  time = 'ASAP';
  justPickUp = false;
  description: string;

  constructor(
      private storage: Storage,
      private orderService: OrderService,
      private accountService: AccountService,
      private alertController: AlertController,
      private customProductService: CustomProductService,
      private router: Router,
      private route: ActivatedRoute,
      private addressService: AddressService
      ) { }

  ionViewWillEnter() {
    this.justPickUp =  !!this.route.snapshot.paramMap.get('pick_up');
    this.addressInit();
    this.getOrderNumber();
    this.getFrom();
  }

  async getOrderNumber() {
    const count = await this.orderService.count();
    this.orderNumber = count + 1;
  }

  async getFrom()  {
    const data = await this.storage.get('cart-from');
    if (data) {this.from = data; }
  }

  async addressInit() {
    const user = await this.storage.get('user');
    const addresses = await this.addressService.allByUser(user.id);
    let address = addresses.find(item => item.is_primary);

    if (addresses && addresses.length) {
      if (!address) {  address = addresses[0]; }
      this.addressTo = `${address.name} - ${address.city}, ${address.street} ${address.house} `;
    }
  }

  tipChange(e) {
    this.tip = Number(e.detail.value);
  }

  selectCost(e) {
    this.cost = e.detail.value;
  }

  async submit() {
    const user = this.accountService.userValue;
    const customProducts = [];

    if (this.justPickUp) {
      this.customProducts = [{title: this.description}];
    }

    if (this.customProducts && this.customProducts.length) {
      for (const item of this.customProducts) {
        const data = await this.customProductService.createOne({title: item.title});
        customProducts.push({
          productId: data.id,
          title: data.title,
          count: item.count,
          type: this.justPickUp ? 'custom_delivery_only' : 'custom'
        });
      }
    }

    if (customProducts.length) {
      this.orderService.create({
        buyer: user.id,
        status: 'opened',
        picker: null,
        total_price: this.tip,
        delivery_time: this.time,
        productsList: customProducts,
        product_address: this.from
      }).then(async () => {
        this.addedAlert();
        this.customProducts = [];
        this.time = 'ASAP';
        this.description = '';
      });
    }
  }

  productsSelect(e) {
    this.customProducts = e;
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
            <div><p>Delivery time</p> <span>${this.time !== 'ASAP' ?
                    moment(this.time).calendar() : 'ASAP'}</span></div>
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
}
