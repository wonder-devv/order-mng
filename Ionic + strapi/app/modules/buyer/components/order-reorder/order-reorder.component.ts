import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Product} from '../../../../interfacces/product';
import {environment} from '../../../../../environments/environment';
import {Storage} from '@ionic/storage';
import {NavController} from '@ionic/angular';

@Component({
  selector: 'app-order-reorder',
  templateUrl: './order-reorder.component.html',
  styleUrls: ['./order-reorder.component.scss'],
})
export class OrderReorderComponent implements OnInit {
  @Input() data: Product;
  @Output() onselect = new EventEmitter<any>();
  apiUrl = environment.apiUrl;

  constructor(
      private storage: Storage,
      public navCtrl: NavController
  ) { }

  ngOnInit() {}

  async reorder(id, price) {
    const products = [{productId: id, count: 1, price}];
    await this.storage.set('cart', products);
    this.onselect.emit();
  }
}
