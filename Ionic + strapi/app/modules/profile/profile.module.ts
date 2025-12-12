import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing.module';
import {MainComponent} from './main/main.component';
import {UiModule} from '../ui/ui.module';
import {IonicModule} from '@ionic/angular';
import {CreditCardComponent} from './credit-card/credit-card.component';
import {PersonalSettingComponent} from './personal-setting/personal-setting.component';
import {CardEditComponent} from './card-edit/card-edit.component';
import {AddressEditComponent} from './address-edit/address-edit.component';
import {ZipeCodeComponent} from './zipe-code/zipe-code.component';
import {PasswordEditComponent} from './password-edit/password-edit.component';
import {LanguageComponent} from './language/language.component';
import {HelpComponent} from './help/help.component';
import {ProblemComponent} from './problem/problem.component';
import {DropdownComponent} from './components/dropdown/dropdown.component';
import {FaqComponent} from './faq/faq.component';
import {AddressComponent} from './address/address.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';


@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    UiModule,
    IonicModule,
    ReactiveFormsModule,
    FormsModule
  ],
  declarations: [
      MainComponent,
      CreditCardComponent,
      PersonalSettingComponent,
      CardEditComponent,
      AddressEditComponent,
      ZipeCodeComponent,
      PasswordEditComponent,
      LanguageComponent,
      HelpComponent,
      ProblemComponent,
      DropdownComponent,
      FaqComponent,
      AddressComponent
  ]
})
export class ProfileModule { }
