import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {CategoryType} from '../interfacces/category-type';
import {map} from 'rxjs/operators';
import {Storage} from '@ionic/storage';

@Injectable()
export class CategoryTypeService {

  constructor(
      private http: HttpClient,
      private storage: Storage
  ) { }

  getAll() {
    return this.http.get<CategoryType[]>(`${environment.apiUrl}/category-types`)
        .pipe(map(res => {
          this.storage.set('category-types', res);
          return res;
        })).toPromise();
  }
}
