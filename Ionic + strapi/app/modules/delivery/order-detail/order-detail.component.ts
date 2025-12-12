import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';


@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.scss'],
})
export class OrderDetailComponent implements OnInit {

  idOrder: number;
  deliveryTime: string;
  totalPrice: number;
  listProduct = [];

  constructor(
    private storage: Storage,
  ) { }

  ngOnInit() {
    this.onGetData();
  }

  async onGetData(){
    const details = await this.storage.get('OderDetails');
    console.log('details', details);
    this.idOrder = details.idOrder;
    this.deliveryTime = details.delivery_time;
    this.totalPrice = details.total_price;
    details.listProduct.map(
      (value) => {
        const product = { productId: value.productId, quantity: value.count };
        this.listProduct.push(product);
      }
    );
  }
}
