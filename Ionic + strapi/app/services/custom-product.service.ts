import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {CustomProduct} from '../interfacces/custom-product';

@Injectable()
export class CustomProductService {

  constructor(private http: HttpClient) { }

  getOne(id: number) {
    return this.http.get<CustomProduct>(`${environment.apiUrl}/custom-products/${id}`)
        .toPromise();
  }

  createOne(data: CustomProduct) {
    return this.http.post<CustomProduct>(`${environment.apiUrl}/custom-products`, data).toPromise();
  }
}
