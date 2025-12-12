import { Component, OnInit } from '@angular/core';
import {CategoryTypeService} from '../../../services/category-type.service';
import {CategoryService} from '../../../services/category.service';
import {AccountService} from '../../../services/account.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {

  constructor(
      private categoryTypeService: CategoryTypeService,
      private categoryService: CategoryService
  ) {}

  ngOnInit() {
   this.categoryTypeService.getAll();
   this.categoryService.getAll();
  }

}
