import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {StartComponent} from './start/start.component';
import {PreparationRoutingModule} from './preparation-routing.module';
import {IonicModule} from '@ionic/angular';
import {UiModule} from '../ui/ui.module';
import {RoleComponent} from './role/role.component';
import {FruitBgComponent} from './components/fruit-bg/fruit-bg.component';
import {BackComponent} from './components/back/back.component';
import {LoginComponent} from './login/login.component';
import {AccountCreateComponent} from './account-create/account-create.component';
import {ReactiveFormsModule} from '@angular/forms';
import {HintComponent} from './components/hint/hint.component';
import {PartnerCreateComponent} from './partner-create/partner-create.component';

@NgModule({
    imports: [
        CommonModule,
        PreparationRoutingModule,
        IonicModule,
        UiModule,
        ReactiveFormsModule
    ],
    declarations: [
        StartComponent,
        RoleComponent,
        FruitBgComponent,
        BackComponent,
        LoginComponent,
        AccountCreateComponent,
        HintComponent,
        PartnerCreateComponent
    ]
})
export class PreparationModule { }
