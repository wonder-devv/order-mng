import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';

@Injectable()
export class CountryService {

  constructor(private http: HttpClient) { }

  all() {
    return this.http.get<any>(`${environment.apiUrl}/countries`).toPromise();
  }

  one(id) {
    return this.http.get<any>(`${environment.apiUrl}/countries/${id}`).toPromise();
  }

}
