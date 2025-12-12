import {NgModule} from '@angular/core';
import {Routes, RouterModule} from '@angular/router';
import {HomeComponent} from './home/home.component';
import {CategoryComponent} from './category/category.component';
import {MarketAddComponent} from './market-add/market-add.component';
import {SubcategoryComponent} from './subcategory/subcategory.component';
import {MarketProductsComponent} from './market-products/market-products.component';
import {CartComponent} from './cart/cart.component';
import {HistoryComponent} from './history/history.component';
import {OrderPerformingComponent} from './order-performing/order-performing.component';
import {AnywhereComponent} from './anywhere/anywhere.component';
import {MarketsListComponent} from './markets-list/markets-list.component';
import {ProductsListComponent} from './products-list/products-list.component';
import {MarketSelectComponent} from './market-select/market-select.component';

const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'cart', component: CartComponent },
    { path: 'category/:id', component: CategoryComponent },
    { path: 'category/:id/:id_s', component: SubcategoryComponent },
    { path: 'market-list', component: MarketsListComponent },
    { path: 'market-list/:category/:subcategory', component: MarketsListComponent },
    { path: 'market-add', component: MarketAddComponent },
    { path: 'market-products/:market', component: MarketProductsComponent },
    { path: 'history', component: HistoryComponent },
    { path: 'order-performing', component: OrderPerformingComponent },
    { path: 'anywhere', component: AnywhereComponent },
    { path: 'anywhere/:pick_up', component: AnywhereComponent },
    { path: 'products-list/:subcategory', component: ProductsListComponent },
    { path: 'market-select/:subcategory', component: MarketSelectComponent },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})

export class BuyerRoutingModule{}
