import { Component, OnInit } from '@angular/core';
import {Storage} from '@ionic/storage';
import {User} from '../../../interfacces';
import {NavController, ViewWillEnter} from '@ionic/angular';
import {AccountService} from '../../../services/account.service';

@Component({
  selector: 'app-language',
  templateUrl: './language.component.html',
  styleUrls: ['./language.component.scss'],
})
export class LanguageComponent implements OnInit, ViewWillEnter {
  user: User;
  constructor(
      private storage: Storage,
      private accountService: AccountService,
      private navCtrl: NavController
  ) { }

  async ngOnInit() {
  }

  async ionViewWillEnter() {
    this.user = await this.storage.get('user');

    this.user.language = this.user.language ? this.user.language : 'en';
  }

  update(){
    this.accountService.update(this.user.id, this.user).then(() => {
      this.navCtrl.back();
    });
  }
}
