import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {IonicModule, IonicRouteStrategy} from '@ionic/angular';
import {SplashScreen} from '@ionic-native/splash-screen/ngx';
import {StatusBar} from '@ionic-native/status-bar/ngx';

import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {enterAnimation} from './animations/nav-animations';
import {IonicStorageModule} from '@ionic/storage';
import {AccountService} from './services/account.service';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import {JwtInterceptor} from './helpers/jwt.interceptor';
import {ErrorInterceptor} from './helpers/error.interceptor';
import {AlertService} from './services/alert.service';
import {ProductService} from './services/product.service';
import {FileService} from './services/file.service';
import {AddressService} from './services/address.service';
import {CountryService} from './services/country.service';
import {RouteReuseStrategy} from '@angular/router';
import {CategoryTypeService} from './services/category-type.service';
import {CategoryService} from './services/category.service';
import {MarketService} from './services/market.service';
import {OrderService} from './services/order.service';
import {PartnerRequestService} from './services/partner-request.service';
import {CustomProductService} from './services/custom-product.service';

@NgModule({
    declarations: [AppComponent],
    entryComponents: [],
    imports: [
        BrowserModule,
        IonicModule.forRoot({navAnimation: enterAnimation}),
        IonicStorageModule.forRoot(),
        HttpClientModule,
        AppRoutingModule,
        BrowserAnimationsModule
    ],
    providers: [
        StatusBar,
        SplashScreen,
        { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
        AccountService,
        AlertService,
        ProductService,
        FileService,
        AddressService,
        CountryService,
        CategoryTypeService,
        CategoryService,
        MarketService,
        OrderService,
        PartnerRequestService,
        CustomProductService
    ],
    bootstrap: [AppComponent]
})
export class AppModule {
}
