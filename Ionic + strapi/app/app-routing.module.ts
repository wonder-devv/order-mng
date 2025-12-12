import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import {AuthGuard} from './helpers/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'preparation', pathMatch: 'full' },
  { path: 'preparation', loadChildren: () => import('./modules/preparation/preparation.module').then(m => m.PreparationModule) },
  { path: 'buyer', canActivate: [AuthGuard],
    loadChildren: () => import('./modules/buyer/buyer.module').then(m => m.BuyerModule)},
  { path: 'profile', canActivate: [AuthGuard],
    loadChildren: () => import('./modules/profile/profile.module').then(m => m.ProfileModule)},
  { path: 'delivery', canActivate: [AuthGuard],
    loadChildren: () => import('./modules/delivery/delivery.module').then(m => m.DeliveryModule)},
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
