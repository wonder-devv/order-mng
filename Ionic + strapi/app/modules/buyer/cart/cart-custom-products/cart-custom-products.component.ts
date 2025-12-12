import {Component, EventEmitter, HostBinding, Input, Output} from '@angular/core';
import {ViewWillEnter} from '@ionic/angular';

@Component({
  selector: 'app-cart-custom-products',
  templateUrl: './cart-custom-products.component.html',
  styleUrls: ['./cart-custom-products.component.scss'],
})
export class CartCustomProductsComponent implements ViewWillEnter {
  @HostBinding('class.active') isActive = false;
  @Output() productsChanges = new EventEmitter();
  @Input() products = [];
  cost = '99.00';
  count = 0;

  constructor() { }

  ionViewWillEnter() {
    this.isActive = !!this.products.length;
  }

  selectCost(e) {
    this.cost = e.detail.value;

    this.emit();
  }

  plus(id) {
    this.products.find(item => item.id === id).count++;
    this.emit();
  }

  minus(id) {
    this.products.find(item => item.id === id).count--;
    this.products = this.products.filter(item => item.count !== 0);

    if (this.products.length === 0) {
      this.isActive = false;
    }
    this.emit();
  }

  addOrder() {
    if (this.products.length) {
      const  newId = this.products[this.products.length - 1].id + 1;
      this.products.push({id: newId, count: 1, title: ''});
    } else{
      this.products.push({id: 1, count: 1, title: ''});
    }
    this.emit();
  }

  emit() {
    this.productsChanges.emit({products: this.products, deposit: this.cost});
  }

  onInputChange(id, text) {
    this.products.find( item => item.id === id).title = text;
    this.emit();
  }
}
