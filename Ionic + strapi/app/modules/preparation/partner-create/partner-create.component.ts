import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {CountryService} from '../../../services/country.service';
import {PartnerRequestService} from '../../../services/partner-request.service';
import {CategoryTypeService} from '../../../services/category-type.service';
import {AlertController} from '@ionic/angular';
import {Router} from '@angular/router';

@Component({
  selector: 'app-partner-create',
  templateUrl: './partner-create.component.html',
  styleUrls: ['./partner-create.component.scss'],
})
export class PartnerCreateComponent implements OnInit {
  loginForm: FormGroup;
  submitted = false;
  requestSuccess = false;
  countryList = [];
  categoryList = [];

  companyLogo: any;
  companyImage: any;

  constructor(
      private formBuilder: FormBuilder,
      private countryService: CountryService,
      private partnerRequestService: PartnerRequestService,
      private categoryTypeService: CategoryTypeService,
      private alertController: AlertController,
      private router: Router
      ) { }

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      company: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      city: ['', Validators.required],
      street: ['', Validators.required],
      house: ['', Validators.required],
      zip: ['', Validators.required],
      country: ['', Validators.required],
      category: ['', Validators.required],
      check1: [false, Validators.requiredTrue],
      check2: [false]
    });

    this.getCountriesList();
    this.getCategoryLists();
  }

  onSubmit() {
    this.submitted = true;
    // stop here if form is invalid
    if (this.loginForm.invalid) { return; }

    this.partnerRequestService.create({
      company: this.f.company.value,
      firstName: this.f.firstName.value,
      lastName: this.f.lastName.value,
      email: this.f.email.value,
      phone: this.f.phone.value,
      city: this.f.city.value,
      street: this.f.street.value,
      house: String(this.f.house.value),
      zip: this.f.zip.value,
      country: this.f.country.value,
      category: this.f.category.value,
      company_logo: this.companyLogo,
      company_image: this.companyImage,
    }).then( async () => {
      this.requestSuccess = true;
      const alert = await this.alertController.create({
        cssClass: 'myAlert custom-alert',
        mode: 'md',
        backdropDismiss: false,
        message: 'Thank you for your application. We will contact you soon',
        buttons: [
          {
            text: 'Ok',
            handler: () => {
              this.router.navigate(['/preparation']);
            }
          }
        ]
      });
      await alert.present();
    });
  }

  async getCountriesList() {
    this.countryList = await this.countryService.all();
  }

  async getCategoryLists() {
    this.categoryList = await this.categoryTypeService.getAll();
  }

  // convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }
}
