import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import {Router} from '@angular/router';

@Component({
  selector: 'app-start',
  templateUrl: './start.component.html',
  styleUrls: ['./start.component.scss'],
})
export class StartComponent implements OnInit {

  constructor(
      private storage: Storage,
      private router: Router
  ) { }

  ngOnInit() {
    setTimeout(async () => {
      const user = await this.storage.get('user');
      if (user) {
        this.router.navigate([user.type === 'buyer' ? '/buyer' : '/delivery']);
      }
    });
  }

}
