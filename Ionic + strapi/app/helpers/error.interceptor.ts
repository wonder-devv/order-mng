import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {AccountService} from '../services/account.service';
import {AlertService} from '../services/alert.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(private accountService: AccountService, private alertService: AlertService) {}

    intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(request).pipe(catchError(err => {
            if (err.status === 401) {
                this.accountService.logout();
            }

            if (err.status === 400) {
                err && err.error.data[0] ?
                this.alertService.error(err.error.data[0].messages[0].message) :
                    this.alertService.error('Sorry, something wrong');
            }

            if (err.status === 403 || err.status === 405) {
                this.alertService.error('Sorry, your account is denied access!!!');
            }

            const error = err.error.message || err.statusText;
            return throwError(error);
        }));
    }
}
