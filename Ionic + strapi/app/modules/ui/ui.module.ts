import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonicModule} from '@ionic/angular';
import {ButtonComponent} from './button/button.component';
import {InputComponent} from './input/input.component';
import {UploadComponent} from './upload/upload.component';
import {TabsComponent} from './tabs/tabs.component';
import {HeaderComponent} from './header/header.component';
import {MenuComponent} from './menu/menu.component';
import {RatingComponent} from './rating/rating.component';
import {TextareaComponent} from './textarea/textarea.component';
import {OrderLineComponent} from './order-line/order-line.component';
import {RouterModule} from '@angular/router';
import {RulesModalComponent} from './modals/rules-modal/rules-modal.component';
import {DateTimeComponent} from './date-time/date-time.component';
import {FormsModule} from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        IonicModule,
        RouterModule,
        FormsModule
    ],
  declarations: [
    ButtonComponent,
    InputComponent,
    UploadComponent,
    TabsComponent,
    HeaderComponent,
    MenuComponent,
    RatingComponent,
    OrderLineComponent,
    TextareaComponent,
    RulesModalComponent,
    DateTimeComponent
  ],
  exports: [
    ButtonComponent,
    InputComponent,
    UploadComponent,
    TabsComponent,
    HeaderComponent,
    MenuComponent,
    RatingComponent,
    OrderLineComponent,
    TextareaComponent,
    RulesModalComponent,
    DateTimeComponent
  ]
})
export class UiModule {
}
