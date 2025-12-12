import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {StartComponent} from './start/start.component';
import {RoleComponent} from './role/role.component';
import {LoginComponent} from './login/login.component';
import {AccountCreateComponent} from './account-create/account-create.component';
import {PartnerCreateComponent} from './partner-create/partner-create.component';

const routes: Routes = [
    { path: '', component: StartComponent},
    { path: 'role', component: RoleComponent},
    { path: 'login', component: LoginComponent},
    { path: 'create-account', component: AccountCreateComponent},
    { path: 'partner-create', component: PartnerCreateComponent}
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],

})
export class PreparationRoutingModule {
}
