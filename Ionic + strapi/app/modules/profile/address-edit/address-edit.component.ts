import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Address} from '../../../interfacces/address';
import {Storage} from '@ionic/storage';
import {CountryService} from '../../../services/country.service';
import {AddressService} from '../../../services/address.service';
import {NavController} from '@ionic/angular';
import {AccountService} from '../../../services/account.service';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-address-edit',
  templateUrl: './address-edit.component.html',
  styleUrls: ['./address-edit.component.scss'],
})
export class AddressEditComponent implements OnInit {
  address: Address;
  form: FormGroup;
  submitted = false;
  countryList = [];

  constructor(
      private formBuilder: FormBuilder,
      private storage: Storage,
      private countryService: CountryService,
      private addressService: AddressService,
      private navCtrl: NavController,
      private accountService: AccountService,
      private route: ActivatedRoute,
  ) { }

  async ngOnInit() {
    const addressId = this.route.snapshot.paramMap.get('id');
    if (addressId) {
      this.addressService.one(Number(addressId)).then(data => {
        this.address = data;
        this.form = this.formBuilder.group({
          name: [this.address.name , Validators.required],
          city: [this.address.city, Validators.required],
          street: [this.address.street, Validators.required],
          house: [this.address.house, Validators.required],
          floor: [this.address.floor],
          apartment: [this.address.apartment],
          description: [this.address.description],
          country: [this.address.country.id, Validators.required],
          is_primary: [this.address.is_primary],
        });
      });
    } else {
      this.form = this.formBuilder.group({
        name: ['Home' , Validators.required],
        city: ['', Validators.required],
        street: ['', Validators.required],
        house: ['', Validators.required],
        floor: [''],
        apartment: [''],
        description: [''],
        is_primary: [false],
        country: ['', Validators.required],
      });
    }

    this.countryList = await this.countryService.all();
  }

  onSubmit() {
    this.submitted = true;

    // stop here if form is invalid
    if (this.form.invalid) { return; }

    const data = {
      name: this.f.name.value,
      city: this.f.city.value,
      country: this.f.country.value,
      street: this.f.street.value,
      house: this.f.house.value,
      floor: this.f.floor.value,
      apartment: this.f.apartment.value,
      description: this.f.description.value,
      is_primary: this.f.is_primary.value,
    };

    if (!!this.address) {
      this.addressService.update(this.address.id, data).subscribe( val => {
        if (val.is_primary) {
          this.primaryUpdate();
        } else {
          this.navCtrl.back();
          this.navCtrl.pop();
        }
      });
    } else {
      const userId = this.accountService.userValue.id;
      this.addressService.create({...data, user: userId}).then(val => {
        if (val.is_primary) {
          this.primaryUpdate();
        } else{
          this.navCtrl.back();
          this.navCtrl.pop();
        }
      });
    }

  }

  // convenience getter for easy access to form fields
  get f() { return this.form.controls; }


  async primaryUpdate() {
    const user = await this.storage.get('user');
    const currentAddress = this.route.snapshot.paramMap.get('id');

    const addresses = await this.addressService.allByUser(user.id);

    for (const address of addresses) {
      if (address.id !== Number(currentAddress)){
        address.is_primary = false;
        const data = await this.addressService.updatePromise(address.id, address);
      }
    }
    this.navCtrl.back();
    this.navCtrl.pop();
  }

}
