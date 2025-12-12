import { Component, OnInit } from '@angular/core';
import {Storage} from '@ionic/storage';
import {environment} from '../../../../environments/environment';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
})
export class MenuComponent implements OnInit {
  menuData: any[] = [];

  apiUrl = environment.apiUrl;
  menuOpened = false;
  openedElement = 0;

  constructor(private storage: Storage) { }

  ngOnInit() {
    this.getList();
  }

  getList() {
    this.storage.get('category-types').then(data => {
      if (data) {
        this.menuData = data.map(item => {
          return {
            id: item.id,
            title: item.title,
            img: this.apiUrl + item.img.url,
            list: item.categories,
          };
        });
      } else {
        setTimeout(() => this.getList(), 1000);
      }
    });
  }

  toggleMenu(index) {
    this.openedElement = this.openedElement === index + 1  ?  0 : index + 1;
  }
}
