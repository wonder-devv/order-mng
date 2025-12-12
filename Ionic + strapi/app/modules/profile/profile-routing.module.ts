import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {MainComponent} from './main/main.component';
import {CreditCardComponent} from './credit-card/credit-card.component';
import {PersonalSettingComponent} from './personal-setting/personal-setting.component';
import {CardEditComponent} from './card-edit/card-edit.component';
import {AddressEditComponent} from './address-edit/address-edit.component';
import {ZipeCodeComponent} from './zipe-code/zipe-code.component';
import {PasswordEditComponent} from './password-edit/password-edit.component';
import {LanguageComponent} from './language/language.component';
import {HelpComponent} from './help/help.component';
import {ProblemComponent} from './problem/problem.component';
import {FaqComponent} from './faq/faq.component';
import {AddressComponent} from './address/address.component';

const routes: Routes = [
    { path: '', component: MainComponent },
    { path: 'credit-card', component: CreditCardComponent },
    { path: 'card-edit', component: CardEditComponent },
    { path: 'personal-setting', component: PersonalSettingComponent },
    { path: 'address-edit/:id', component: AddressEditComponent },
    { path: 'address-edit', component: AddressEditComponent },
    { path: 'zip-code', component: ZipeCodeComponent },
    { path: 'password-edit', component: PasswordEditComponent },
    { path: 'language', component: LanguageComponent },
    { path: 'help', component: HelpComponent },
    { path: 'problem', component: ProblemComponent },
    { path: 'faq', component: FaqComponent },
    { path: 'address', component: AddressComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileRoutingModule { }
