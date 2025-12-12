import { Injectable } from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';

@Injectable()
export class FileService {

  constructor(private http: HttpClient) { }

  all() {
    return this.http.get<any>(`${environment.apiUrl}/upload/files`);
  }

  one(id) {
    return this.http.get<any>(`${environment.apiUrl}/upload/files/${id}`);
  }

  upload(file){
    return this.http.post<any>(`${environment.apiUrl}/upload`, file);
  }

  delete(id){
    return this.http.delete<any>(`${environment.apiUrl}/upload/files${id}`);
  }
}
