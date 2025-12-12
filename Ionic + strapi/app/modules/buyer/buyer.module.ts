import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {IonicModule} from '@ionic/angular';
import {UiModule} from '../ui/ui.module';
import {BuyerRoutingModule} from './buyer-routing.module';
import {HomeComponent} from './home/home.component';
import {SearchComponent} from './components/search/search.component';
import {BranchCategoryComponent} from './components/branch-category/branch-category.component';
import {PartnerBoxesComponent} from './components/partner-boxes/partner-boxes.component';
import {CategoryComponent} from './category/category.component';
import {CategoryItemComponent} from './components/category-item/category-item.component';
import {MarketItemComponent} from './components/market-item/market-item.component';
import {MarketAddComponent} from './market-add/market-add.component';
import {SubcategoryComponent} from './subcategory/subcategory.component';
import {MarketProductsComponent} from './market-products/market-products.component';
import {OrderItemComponent} from './components/order-item/order-item.component';
import {OrderBoxComponent} from './components/order-box/order-box.component';
import {CartComponent} from './cart/cart.component';
import {HistoryComponent} from './history/history.component';
import {HistoryItemComponent} from './components/history-item/history-item.component';
import {OrderPerformingComponent} from './order-performing/order-performing.component';
import {PickerNoteComponent} from './components/picker-note/picker-note.component';
import {OrderDetailComponent} from './order-performing/order-detail/order-detail.component';
import {AnywhereComponent} from './anywhere/anywhere.component';
import {OrderReorderComponent} from './components/order-reorder/order-reorder.component';
import {BranchCategoryItemComponent} from './components/branch-category/branch-category-item/branch-category-item.component';
import {MarketsListComponent} from './markets-list/markets-list.component';
import {CartCustomProductsComponent} from './cart/cart-custom-products/cart-custom-products.component';
import {CustomProductComponent} from './components/custom-product/custom-product.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {PopularProductsComponent} from './cart/popular-products/popular-products.component';
import {EmptyCartComponent} from './cart/empty-cart/empty-cart.component';
import {ProductsListComponent} from './products-list/products-list.component';
import {MarketSelectComponent} from './market-select/market-select.component';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    BuyerRoutingModule,
    UiModule,
    FormsModule,
    ReactiveFormsModule
  ],
  declarations: [
    HomeComponent,
    SearchComponent,
    BranchCategoryComponent,
    PartnerBoxesComponent,
    CategoryComponent,
    CategoryItemComponent,
    MarketsListComponent,
    MarketItemComponent,
    MarketAddComponent,
    SubcategoryComponent,
    MarketProductsComponent,
    OrderItemComponent,
    OrderBoxComponent,
    CartComponent,
    PopularProductsComponent,
    EmptyCartComponent,
    HistoryComponent,
    HistoryItemComponent,
    OrderPerformingComponent,
    PickerNoteComponent,
    OrderDetailComponent,
    AnywhereComponent,
    CustomProductComponent,
    OrderReorderComponent,
    BranchCategoryItemComponent,
    CartCustomProductsComponent,
    ProductsListComponent,
    MarketSelectComponent,
  ]
})
export class BuyerModule { }
