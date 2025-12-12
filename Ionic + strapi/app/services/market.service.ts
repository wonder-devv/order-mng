import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Storage} from '@ionic/storage';
import {environment} from '../../environments/environment';
import {map} from 'rxjs/operators';
import {Market} from '../interfacces/market';

@Injectable()
export class MarketService {

  constructor(
      private http: HttpClient,
      private storage: Storage
  ) { }

  getAllByCity(city) {
    return this.http.get<Market[]>(`${environment.apiUrl}/markets?city=${city}`)
        .pipe(map(res => {
          this.storage.set('markets', res);
          return res;
        })).toPromise();
  }
}
