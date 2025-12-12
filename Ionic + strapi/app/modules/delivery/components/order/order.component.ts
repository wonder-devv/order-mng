import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage';
import { Order } from 'src/app/interfacces/order';
import { Product } from 'src/app/interfacces/product';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss'],
})
export class OrderComponent implements OnInit {

  @Input() dataSourse: Order;
  @Input() tips: boolean;

  quantityItems: number;
  market: string;
  isShownTips: boolean;

  constructor(
    private route: Router,
    private storage: Storage,
    private productService: ProductService
  ) { }

  ngOnInit() {
    this.quantityItems = this.dataSourse.productsList.length;
    this.isShownTips = this.tips ? (this.dataSourse.tips > 0 ? true : false) : false;
    this.setMarket();
  }

  async setMarket() {
    const listProduct = this.dataSourse.productsList;
    const product: Product = await this.productService.one(this.dataSourse.productsList[0].productId);
    this.market = await product.market.title;
    if ((listProduct.length > 1) && (this.market)) {
      this.market = "several markets";
    }
  }

  onTakeOrder() {
    this.storage.set('orderPerofrming', this.dataSourse);
    this.route.navigateByUrl('/delivery/performing');
  }

  onDetails() {
    const details = {
      idOrder: this.dataSourse.id,
      delivery_time: this.dataSourse.delivery_time,
      listProduct: this.dataSourse.productsList,
      tips: this.dataSourse.tips,
      total_price: this.dataSourse.total_price
    }
    this.storage.set('OderDetails', details);
    this.route.navigateByUrl('/delivery/order-detail');
  }


}
