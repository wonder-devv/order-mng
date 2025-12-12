import { Injectable } from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Address} from '../interfacces/address';
import {Storage} from '@ionic/storage';
import {map} from 'rxjs/operators';

@Injectable()
export class AddressService {

  constructor(
      private http: HttpClient,
      private storage: Storage,
  ) {}

  one(id: number) {
      return this.http.get<Address>(`${environment.apiUrl}/addresses/${id}`).pipe(map(x => {
          this.storage.set('address', x);
          return x;
      })).toPromise();
  }

  create(address) {
    return this.http.post<Address>(`${environment.apiUrl}/addresses`, address)
        .pipe(map(data => {
          this.storage.set('address', data);
          return data;
        })).toPromise();
  }

  update(id, params) {
    return this.http.put<Address>(`${environment.apiUrl}/addresses/${id}`, params)
        .pipe(map(x => {
          this.storage.set('address', x);
          return x;
        }));
  }

    updatePromise(id, params) {
        return this.http.put<Address>(`${environment.apiUrl}/addresses/${id}`, params)
            .pipe(map(x => {
                this.storage.set('address', x);
                return x;
            })).toPromise();
    }

  allByUser(id) {
    return this.http.get<Address[]>(`${environment.apiUrl}/addresses?user=${id}`).pipe(map(x => {
      this.storage.set('addresses', x);
      return x;
    })).toPromise();
  }

}
