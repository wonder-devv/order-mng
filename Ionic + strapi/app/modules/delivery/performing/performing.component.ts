import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { Order } from 'src/app/interfacces/order';


@Component({
  selector: 'app-performing',
  templateUrl: './performing.component.html',
  styleUrls: ['./performing.component.scss'],
})
export class PerformingComponent implements OnInit {

  clientData = {};

  constructor(private storage: Storage) { }

  ngOnInit() {
    this.onGetData();
  }

  async onGetData() {
    const order: Order = await this.storage.get('orderPerofrming');
    console.log('order = ', order);
    this.clientData = {
      avatar: `${order.buyer.profile_image.url}`,
      name: `${order.buyer.firstName} ${order.buyer.lastName}`,
      phone: `${order.buyer.phone}`,
      chat: ''
    }
  }
}
