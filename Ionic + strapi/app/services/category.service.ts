import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Storage} from '@ionic/storage';
import {CategoryType} from '../interfacces/category-type';
import {environment} from '../../environments/environment';
import {map} from 'rxjs/operators';

@Injectable()
export class CategoryService {

  constructor(
      private http: HttpClient,
      private storage: Storage
  ) { }

  getAll() {
    return this.http.get<CategoryType[]>(`${environment.apiUrl}/categories`)
        .pipe(map(res => {
          this.storage.set('categories', res);
          return res;
        })).toPromise();
  }

  getSubcategory(id) {
      return this.http.get<any>(`${environment.apiUrl}/subcategories/${id}`).pipe(map(res => {
          this.storage.set('subcategory', res);
          return res;
      })).toPromise();
  }
}
