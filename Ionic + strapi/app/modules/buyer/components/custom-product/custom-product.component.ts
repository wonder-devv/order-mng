import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-custom-product',
  templateUrl: './custom-product.component.html',
  styleUrls: ['./custom-product.component.scss'],
})
export class CustomProductComponent implements OnInit {
  @Output() data = new EventEmitter();
  count = 0;
  products = [{id: 1, count: 1, title: '', img: null}];

  constructor() { }

  ngOnInit() {}

  plus(id) {
    this.products.find(item => item.id === id).count++;
    this.emit();
  }

  minus(id) {
    this.products.find(item => item.id === id).count--;
    this.products = this.products.filter(item => item.count !== 0);
    this.emit();
  }

  addOrder() {
    if (this.products.length) {
      const  newId = this.products[this.products.length - 1].id + 1;
      this.products.push({id: newId, count: 1, title: '', img: null});
    } else{
      this.products.push({id: 1, count: 1, title: '', img: null});
    }
    this.emit();
  }

  delete(id) {
    this.products = this.products.filter(item => item.id !== id);
    this.emit();
  }

  emit() {
    this.data.emit(this.products);
  }

  onInputChange(id, text) {
    this.products.find( item => item.id === id).title = text;
    this.emit();
  }
}
