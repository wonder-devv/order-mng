import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { Storage } from '@ionic/storage';
import {first} from 'rxjs/operators';
import {AccountService} from '../../../services/account.service';
import {Router} from '@angular/router';
import {AddressService} from '../../../services/address.service';
import {CountryService} from '../../../services/country.service';
import {ViewWillEnter} from '@ionic/angular';

@Component({
  selector: 'app-account-create',
  templateUrl: './account-create.component.html',
  styleUrls: ['./account-create.component.scss'],
})
export class AccountCreateComponent implements OnInit, ViewWillEnter {
  role = '';
  loginForm: FormGroup;
  submitted = false;
  isSocialMember = false;
  started = false;

  profileImage;
  passportImage;
  countryList = [];

  constructor(
      private storage: Storage,
      private formBuilder: FormBuilder,
      private accountService: AccountService,
      private router: Router,
      private addressService: AddressService,
      private countryService: CountryService
  ) {
  }

  async ionViewWillEnter() {
    this.role = await this.storage.get('role');
    this.isSocialMember = await this.storage.get('social_member');
    this.formInit();
    this.started = true;
  }

  ngOnInit() {
  }

  formInit() {
    const buyerControls = {
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('((?=.*[a-z])(?=.*[A-Z]).{8,30})')]],
      check1: [false, Validators.requiredTrue],
      check2: [false]
    };
    const socialControls = {
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('((?=.*[a-z])(?=.*[A-Z]).{8,30})')]],
      country: ['', Validators.required],
      city: ['', Validators.required],
      street: ['', Validators.required],
      house: ['', Validators.required],
      zip: ['', Validators.required],
      check1: [false, Validators.requiredTrue],
      check2: [false]
    };

    const pickerControls = {
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('((?=.*[a-z])(?=.*[A-Z]).{8,30})')]],
      country: ['', Validators.required],
      city: ['', Validators.required],
      street: ['', Validators.required],
      house: ['', Validators.required],
      zip: ['', Validators.required],
      check1: [false, Validators.requiredTrue],
      check2: [false]
    };

    if (this.role === 'buyer') {
      this.loginForm = this.isSocialMember ?
          this.formBuilder.group(socialControls) : this.formBuilder.group(buyerControls);

      if (this.isSocialMember) {
        this.getCountriesList();
      }
    } else if (this.role === 'picker' || this.role === 'volunteer') {
      this.getCountriesList();
      return this.loginForm = this.formBuilder.group(pickerControls);
    }
  }

  // convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }


  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.loginForm.invalid) { return; }

    this.role === 'buyer' && !this.isSocialMember ?
                  this.registration() : this.registrationWithAddress();
  }

  registration() {
    this.accountService.register({
      firstName: this.f.firstName.value,
      lastName: this.f.lastName.value,
      username: Math.random().toString(36).substr(2, 15),
      email: this.f.email.value,
      phone: this.f.phone.value,
      password: this.f.password.value,
      type: this.role,
      isNewsletter: this.f.check2.value
    }).pipe(first()).subscribe(val => {
      this.router.navigate([val.user.type === 'buyer' ? '/buyer' : '/delivery']);
    });
  }

  async registrationWithAddress() {
    if ((this.profileImage && this.passportImage) || (this.passportImage && this.isSocialMember)) {
      const address = await this.addressService.create({
        city: this.f.city.value,
        street: this.f.street.value,
        house: this.f.house.value,
        country: this.f.country.value,
        floor: 1,
        apartment: 1,
      });

      const data = this.isSocialMember ?
          {
            firstName: this.f.firstName.value,
            lastName: this.f.lastName.value,
            username: Math.random().toString(36).substr(2, 15),
            email: this.f.email.value,
            phone: this.f.phone.value,
            password: this.f.password.value,
            zip_code: this.f.zip.value,
            passport_image: this.passportImage,
            addresses: [address.id],
            type: this.role,
            isSocial: true,
            isNewsletter: this.f.check2.value
          } :
          {
            firstName: this.f.firstName.value,
            lastName: this.f.lastName.value,
            username: Math.random().toString(36).substr(2, 15),
            email: this.f.email.value,
            phone: this.f.phone.value,
            password: this.f.password.value,
            zip_code: this.f.zip.value,
            profile_image: this.profileImage,
            passport_image: this.passportImage,
            // iban: this.f.iban.value,
            addresses: [address.id],
            type: this.role,
            isNewsletter: this.f.check2.value
          };

      this.accountService.register(data).pipe(first()).subscribe(val => {
        this.router.navigate([val.user.type === 'buyer' ? '/buyer' : '/delivery']);
      });
    }
  }

  async getCountriesList() {
    this.countryList = await this.countryService.all();
  }

}
