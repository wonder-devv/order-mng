import { Injectable } from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {map} from 'rxjs/operators';
import {Storage} from '@ionic/storage';
import {Product} from '../interfacces/product';

@Injectable()
export class ProductService {

  constructor(
      private http: HttpClient,
      private storage: Storage
  ) { }

  allByMarket(marketId) {
      return this.http.get<Product[]>(`${environment.apiUrl}/products?market=${marketId}`)
          .toPromise();
  }

  allByCategory(categoryId) {
      return this.http.get<Product[]>(`${environment.apiUrl}/products?subcategory=${categoryId}`)
          .pipe(map(res => {
              this.storage.set('products', res);
              return res;
          })).toPromise();
  }

  allByMarketAndCategory(marketId, subId) {
    return this.http.get<Product[]>(`${environment.apiUrl}/products?market=${marketId}&subcategory=${subId}`)
        .pipe(map(res => {
          this.storage.set('products', res);
          return res;
        })).toPromise();
  }

  mostFrequently() {
      return this.http.get<Product[]>(`${environment.apiUrl}/products?_limit=4`)
          .pipe(map(res => {
              this.storage.set('products', res);
              return res;
          })).toPromise();
  }

  one(id: number) {
      return this.http.get<Product>(`${environment.apiUrl}/products/${id}`)
          .toPromise();
  }
}
