import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable} from 'rxjs';
import {User} from '../interfacces';
import {HttpClient} from '@angular/common/http';
import {map} from 'rxjs/operators';
import {environment} from '../../environments/environment';
import {Router} from '@angular/router';
import {NavController} from '@ionic/angular';
import {Storage} from '@ionic/storage';

@Injectable()
export class AccountService {
  public subject$: BehaviorSubject<User> = new BehaviorSubject(null);
  public user: Observable<User>;

  constructor(
      private router: Router,
      private http: HttpClient,
      private navCtrl: NavController,
      private storage: Storage
  ) {
      storage.get('user').then(user => {
          this.subject$.next(user);
          this.user = this.subject$.asObservable();
      });
  }

  public get userValue(): any {
    return this.subject$.value;
  }

  login(identifier, password) {
      this.storage.set('user', null);
      localStorage.removeItem('jwt');
      this.subject$.next(null);
      return this.http.post<{jwt: string, user: User}>
      (`${environment.apiUrl}/auth/local`, { identifier, password })
          .pipe(map(data => {
            localStorage.setItem('jwt', JSON.stringify(data.jwt));
            this.storage.set('user', data.user);
            this.subject$.next(data.user);
            return data.user;
          }));
  }

  register(user: any) {
      return this.http.post<{jwt: string, user: User}>(`${environment.apiUrl}/auth/local/register`, user)
          .pipe(map(data => {
              localStorage.setItem('jwt', JSON.stringify(data.jwt));
              this.storage.set('user', data.user);
              this.subject$.next(data.user);
              return data;
          }));
  }

  update(id, params) {
    return this.http.put(`${environment.apiUrl}/users/${id}`, params)
        .pipe(map(x => {
          // update stored user if the logged in user updated their own record
          if (id === this.userValue.id) {
            // update local storage
            const user = { ...this.userValue, ...params };
            this.storage.set('user', user);
            this.subject$.next(user);
          }
          return x;
        })).toPromise();
  }

  logout() {
      this.storage.set('user', null);
      localStorage.removeItem('jwt');
      this.subject$.next(null);
      this.navCtrl.pop();
      this.router.navigate(['/preparation/login']);
  }
}
