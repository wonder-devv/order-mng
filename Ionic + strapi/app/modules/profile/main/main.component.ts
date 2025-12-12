import { Component, OnInit } from '@angular/core';
import {AccountService} from '../../../services/account.service';
import {environment} from '../../../../environments/environment';
import {User} from '../../../interfacces';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent implements OnInit {
  apiUrl = environment.apiUrl;
  user: User;

  constructor(
      private accountService: AccountService
  ) { }

  ngOnInit() {
    this.accountService.subject$.subscribe(user => {
      this.user = user;
    });
  }

  logout() {
    this.accountService.logout();
  }
}
