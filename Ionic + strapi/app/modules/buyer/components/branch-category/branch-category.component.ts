import { Component, OnInit } from '@angular/core';
import {CategoryType} from '../../../../interfacces/category-type';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-branch-category',
  templateUrl: './branch-category.component.html',
  styleUrls: ['./branch-category.component.scss'],
})
export class BranchCategoryComponent implements OnInit {
  categoryTypes: CategoryType[] = [];

  constructor(private storage: Storage) { }

  ngOnInit() {
    this.getList();
  }

  getList() {
    this.storage.get('category-types').then(data => {
      data ? this.categoryTypes = data : setTimeout(() => this.getList(), 1000);
    });
  }
}
