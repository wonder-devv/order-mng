import { Component } from '@angular/core';
import {Address} from '../../../interfacces/address';
import {CountryService} from '../../../services/country.service';
import {AddressService} from '../../../services/address.service';
import {Storage} from '@ionic/storage';
import {ViewWillEnter} from '@ionic/angular';

@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.scss'],
})
export class AddressComponent implements ViewWillEnter {
  addresses: Address[];

  constructor(
      private storage: Storage,
      private countryService: CountryService,
      private addressService: AddressService,
  ) { }

  async ionViewWillEnter() {
    const user = await this.storage.get('user');
    this.addresses = await this.addressService.allByUser(user.id);
  }

}
