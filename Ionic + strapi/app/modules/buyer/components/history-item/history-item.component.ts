import {Component, Input, OnInit} from '@angular/core';
import {Order} from '../../../../interfacces/order';
import {ProductService} from '../../../../services/product.service';
import {Product} from '../../../../interfacces/product';

@Component({
  selector: 'app-history-item',
  templateUrl: './history-item.component.html',
  styleUrls: ['./history-item.component.scss'],
})
export class HistoryItemComponent implements OnInit {
  @Input() data: Order;
  productsList: Product[] = [];
  total = 0;

  constructor(private productService: ProductService) { }

  async ngOnInit() {
    this.data.productsList.forEach(async item => {
      const product = await this.productService.one(item.productId);
      this.productsList.push(product);
    });
  }

}
