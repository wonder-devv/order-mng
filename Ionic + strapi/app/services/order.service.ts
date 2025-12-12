import { Injectable } from '@angular/core';
import {environment} from '../../environments/environment';
import {map} from 'rxjs/operators';
import {HttpClient} from '@angular/common/http';
import {Storage} from '@ionic/storage';
import {Order} from '../interfacces/order';

@Injectable()
export class OrderService {

  constructor(
      private http: HttpClient,
      private storage: Storage,
  ) { }


  allForBuyerByStatus(userId: number, status: string) {
    return this.http.get<Order[]>(`${environment.apiUrl}/orders?buyer=${userId}&status=${status}&_limit=5&_sort=id:DESC`)
        .pipe(map(res => {
          this.storage.set('orders', res);
          return res;
        })).toPromise();
  }

  count() {
    return this.http.get<number>(`${environment.apiUrl}/orders/count`).toPromise();
  }


  create(order: Order) {
    return this.http.post<Order>(`${environment.apiUrl}/orders`, order)
        .pipe(map(res => {
            this.storage.set('order', res);
            return res;
        })).toPromise();
  }

  AllOrders() {
    return this.http.get<[Order]>(`${environment.apiUrl}/orders?_sort=id:DESC`)
    .pipe(
      map((datasourse) => {
        const result = [];
        datasourse.map(
          (value: Order) => {
            if (value.status === "opened") {
              result.push(value);
            }
          }
        );
        return result;
      }
      )
    )
    .toPromise();
  }

}
