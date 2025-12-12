import { Component, OnInit } from '@angular/core';
import {Storage} from '@ionic/storage';
import {User} from '../../../interfacces';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AccountService} from '../../../services/account.service';
import {environment} from '../../../../environments/environment';
import {NavController} from '@ionic/angular';

@Component({
  selector: 'app-personal-setting',
  templateUrl: './personal-setting.component.html',
  styleUrls: ['./personal-setting.component.scss'],
})
export class PersonalSettingComponent implements OnInit {
  apiUrl = environment.apiUrl;
  user: User;
  form: FormGroup;
  submitted = false;

  constructor(
      private storage: Storage,
      private formBuilder: FormBuilder,
      private accountService: AccountService,
      private navCtrl: NavController
  ) {
  }

  async ngOnInit() {
    this.user = await this.storage.get('user');

    this.form = this.formBuilder.group({
      firstName: [this.user.firstName, Validators.required],
      lastName: [this.user.lastName, Validators.required],
      phone: [this.user.phone, Validators.required],
      email: [this.user.email, Validators.email],
    });
  }

  onSubmit() {
    this.submitted = true;

    // stop here if form is invalid
    if (this.form.invalid) { return; }

    this.accountService.update(this.user.id, {
          ...this.user,
          firstName: this.f.firstName.value,
          lastName: this.f.lastName.value,
          email: this.f.email.value,
          phone: this.f.phone.value
        }).then(() => this.navCtrl.back() );
  }

  // convenience getter for easy access to form fields
  get f() { return this.form.controls; }
}
