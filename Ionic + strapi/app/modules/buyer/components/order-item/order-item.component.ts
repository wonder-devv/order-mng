import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Product} from '../../../../interfacces/product';
import {environment} from '../../../../../environments/environment';

@Component({
  selector: 'app-order-item',
  templateUrl: './order-item.component.html',
  styleUrls: ['./order-item.component.scss'],
})
export class OrderItemComponent {
  @Input() showOnly = false;
  @Input() isPartnerImage = false;
  @Input() data: Product;
  @Output() countData = new EventEmitter();
  @Input() count = 0;
  apiUrl = environment.apiUrl;

  constructor() { }


  add() {
    this.count++;
    this.emit();
  }
  remove() {
    this.count--;
    this.count = this.count <= 0 ? 0 : this.count--;
    this.emit();
  }

  emit() {
    this.countData.emit(
        {productId: this.data.id, count: this.count,
          price: this.data.price, market: this.data.market ? this.data.market.id : null
        }
    );
  }
}
