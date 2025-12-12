import { Component } from '@angular/core';
import {Storage} from '@ionic/storage';
import {MarketService} from '../../../services/market.service';
import {Market} from '../../../interfacces/market';
import {ViewWillEnter} from '@ionic/angular';
import {AddressService} from '../../../services/address.service';
import {AlertService} from '../../../services/alert.service';

@Component({
  selector: 'app-market-list',
  templateUrl: './markets-list.component.html',
  styleUrls: ['./markets-list.component.scss'],
})
export class MarketsListComponent implements ViewWillEnter {
  marketList: Market[] = [];
  subId = '';

  constructor(
      private storage: Storage,
      private marketService: MarketService,
      private addressService: AddressService,
      private alertService: AlertService
  ) { }

  ionViewWillEnter() {
    this.getMarketsAll();
  }

  async getMarketsAll() {
    const user = await this.storage.get('user');
    const addresses = await this.addressService.allByUser(user.id);
    let address = addresses.find(item => item.is_primary);

    if (addresses && addresses.length) {
      if (!address) {  address = addresses[0]; }
      this.marketList = await this.marketService.getAllByCity(address.city);
    } else{
      this.alertService.addressNotFoundAlert();
    }
  }
}
