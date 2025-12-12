import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonicModule} from '@ionic/angular';

import { DeliveryRoutingModule } from './delivery-routing.module';
import {HomeComponent} from './home/home.component';
import {UiModule} from '../ui/ui.module';
import {StatisticsComponent} from './components/statistics/statistics.component';
import {OrderComponent} from './components/order/order.component';
import {ClientLineComponent} from './components/client-line/client-line.component';
import {ProductItemComponent} from './components/product-item/product-item.component';
import {MapTabComponent} from './components/map-tab/map-tab.component';
import {StatusComponent} from './status/status.component';
import {StatusBoxComponent} from './components/status-box/status-box.component';
import {OrderDetailComponent} from './order-detail/order-detail.component';
import {HistoryComponent} from './history/history.component';
import {StatsComponent} from './stats/stats.component';
import {ChatComponent} from './chat/chat.component';
import {PerformingComponent} from './performing/performing.component';
import {StepOneComponent} from './performing/step-one/step-one.component';
import {StepTwoComponent} from './performing/step-two/step-two.component';


@NgModule({
    declarations: [
        HomeComponent,
        StatisticsComponent,
        OrderComponent,
        ClientLineComponent,
        ProductItemComponent,
        MapTabComponent,
        StatusComponent,
        StatusBoxComponent,
        OrderDetailComponent,
        HistoryComponent,
        StatsComponent,
        ChatComponent,
        PerformingComponent,
        StepOneComponent,
        StepTwoComponent
    ],
    imports: [
        CommonModule,
        DeliveryRoutingModule,
        UiModule,
        IonicModule
    ],
    exports: [
        OrderComponent
    ]
})
export class DeliveryModule { }
