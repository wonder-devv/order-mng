import { Component } from '@angular/core';
import {ViewWillEnter} from '@ionic/angular';
import {AddressService} from '../../../services/address.service';
import {MarketService} from '../../../services/market.service';
import {AlertService} from '../../../services/alert.service';
import {Storage} from '@ionic/storage';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-market-select',
  templateUrl: './market-select.component.html',
  styleUrls: ['./market-select.component.scss'],
})
export class MarketSelectComponent implements ViewWillEnter {
  isLocal = false;
  marketList;
  subId: string;

  constructor(
      private storage: Storage,
      private addressService: AddressService,
      private marketService: MarketService,
      private alertService: AlertService,
      private route: ActivatedRoute,
      private router: Router
  ) { }

  ionViewWillEnter() {
    this.subId = this.route.snapshot.paramMap.get('subcategory');

    this.partnersInit();
  }

  async partnersInit() {
    const user = await this.storage.get('user');
    const addresses = await this.addressService.allByUser(user.id);
    let address = addresses.find(item => item.is_primary);

    if (addresses && addresses.length) {
      if (!address) {  address = addresses[0]; }
      let list = await this.marketService.getAllByCity(address.city);

      list = list.filter(item => {
        const hasProduct = item.products.find(val => val.subcategory === Number(this.subId));
        if (hasProduct) { return item; }
      });


      const cartProd = await this.storage.get('cart');
      const isSame = cartProd.every(item => item.market === cartProd[0].market);

      if (isSame) { this.marketList = list; }
    } else{
      this.alertService.addressNotFoundAlert();
    }
  }

  async selectLocalMarket() {
    await this.storage.set('cart-from', 'Locale market');
    this.router.navigate(['/buyer/cart']);
  }

  async selectMarket(data){
    await this.storage.set('cart-from', data.full_address);
    this.router.navigate(['/buyer/cart']);
  }
}
