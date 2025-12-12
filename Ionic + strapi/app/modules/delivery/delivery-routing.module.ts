import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import {HomeComponent} from './home/home.component';
import {StatusComponent} from './status/status.component';
import {OrderDetailComponent} from './order-detail/order-detail.component';
import {HistoryComponent} from './history/history.component';
import {StatsComponent} from './stats/stats.component';
import {ChatComponent} from './chat/chat.component';
import {PerformingComponent} from './performing/performing.component';
import {StepOneComponent} from './performing/step-one/step-one.component';
import {StepTwoComponent} from './performing/step-two/step-two.component';

const routes: Routes = [
  { path: '', component: HomeComponent},
  { path: 'status', component: StatusComponent},
  { path: 'order-detail', component: OrderDetailComponent},
  { path: 'history', component: HistoryComponent},
  { path: 'stats', component: StatsComponent},
  { path: 'chat', component: ChatComponent},
  { path: 'performing', component: PerformingComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'one'},
      { path: 'one', component: StepOneComponent},
      { path: 'two', component: StepTwoComponent},
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DeliveryRoutingModule { }
