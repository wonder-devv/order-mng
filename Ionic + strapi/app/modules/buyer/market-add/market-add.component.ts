import { Component } from '@angular/core';
import {ViewWillEnter} from '@ionic/angular';
import {CountryService} from '../../../services/country.service';
import { Storage } from '@ionic/storage';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';

@Component({
  selector: 'app-market-add',
  templateUrl: './market-add.component.html',
  styleUrls: ['./market-add.component.scss'],
})
export class MarketAddComponent implements ViewWillEnter {
  countryList = [];
  form: FormGroup;
  submitted = false;

  constructor(
      private countryService: CountryService,
      private storage: Storage,
      private formBuilder: FormBuilder,
      private router: Router
  ) { }

  ionViewWillEnter() {
    this.form = this.formBuilder.group({
      country: ['', Validators.required],
      city: ['', Validators.required],
      street: ['', Validators.required],
      street_n: ['', Validators.required],
      plz: ['', Validators.required],
      market: ['', Validators.required],
    });
    this.getCountriesList();
  }

  async getCountriesList() {
    this.countryList = await this.countryService.all();
  }

  // convenience getter for easy access to form fields
  get f() { return this.form.controls; }

  async onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.form.invalid) { return; }

    const data = `${this.f.country.value}, ${this.f.city.value}, ${this.f.market.value}, ${this.f.street.value} ${this.f.street_n.value}, ${this.f.plz.value}`;
    await this.storage.set('cart-from', data);
    this.router.navigate(['/buyer/cart']);
  }
}
