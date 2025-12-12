import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';

@Injectable()
export class PartnerRequestService {

  constructor(private http: HttpClient) { }

  create(data) {
    return this.http.post(`${environment.apiUrl}/partner-requests`, data).toPromise();
  }
}
