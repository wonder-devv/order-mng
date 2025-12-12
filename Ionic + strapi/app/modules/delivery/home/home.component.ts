import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { Order } from 'src/app/interfacces/order';
import { OrderService } from 'src/app/services/order.service';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {

  quantityOders: number = 0;
  income: number = 0;
  dataSourse: [Order];
  role: boolean;

  constructor(
    private storage: Storage,
    private orderService: OrderService,
  ) {}


  ngOnInit() {
    this.getDataOder();
  }

  async getDataOder() {
    this.role = await this.storage.get('role') === 'picker' ? true : false;
    this.orderService.AllOrders()
    .then(
      (data) => {
        this.dataSourse = data as [Order];
        this.dataSourse.map(
          (value: Order) => {
              this.income += value.total_price;
              this.quantityOders++;
          }
        );
      }
    )
    .catch(
      (error) => {
        console.log('error: ', error);
      }
    );
  }

}
