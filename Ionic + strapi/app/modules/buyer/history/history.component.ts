import { Component } from '@angular/core';
import {OrderService} from '../../../services/order.service';
import {ViewWillEnter} from '@ionic/angular';
import {Storage} from '@ionic/storage';
import {Order} from '../../../interfacces/order';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss'],
})
export class HistoryComponent implements ViewWillEnter {
  historyType: 'past' | 'current' = 'current';
  currentOrders: Order[] = [];

  constructor(
      private orderService: OrderService,
      private storage: Storage
  ) { }

  async ionViewWillEnter() {
    const user = await this.storage.get('user');
    this.currentOrders = await this.orderService.allForBuyerByStatus(user.id, 'opened');
  }
}
