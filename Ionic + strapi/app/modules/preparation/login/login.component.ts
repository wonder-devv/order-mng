import { Component } from '@angular/core';
import { Storage } from '@ionic/storage';
import {AccountService} from '../../../services/account.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {first} from 'rxjs/operators';
import {Router} from '@angular/router';
import {ViewWillEnter} from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements ViewWillEnter {
  role: string;
  loginForm: FormGroup;
  submitted = false;
  isSocialMember = false;

  constructor(
      private storage: Storage,
      private formBuilder: FormBuilder,
      private accountService: AccountService,
      private router: Router,
  ) {}


  ionViewWillEnter() {
    this.prepearData();
  }

  prepearData() {
    this.storage.get('role').then(val => {
      if (val) {
        this.role = val;
        this.loginForm = this.formBuilder.group({
          email: ['', [Validators.required, Validators.email]],
          password: ['', [Validators.required, Validators.minLength(8)]]
        });
        this.storage.get('social_member').then(data => this.isSocialMember = data);
      } else {
        setTimeout(() => this.prepearData(), 1000);
      }
    });
  }
  // convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }

  onSubmit() {
    this.submitted = true;

    // stop here if form is invalid
    if (this.loginForm.invalid) { return; }

    this.accountService.login( this.f.email.value, this.f.password.value ).pipe(first())
        .subscribe(user => {
          this.router.navigate([user.type === 'buyer' ? '/buyer' : '/delivery']);
        });
  }

}
