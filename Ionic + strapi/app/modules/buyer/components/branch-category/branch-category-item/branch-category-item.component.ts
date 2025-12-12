import {Component, Input, OnInit} from '@angular/core';
import {CategoryType} from '../../../../../interfacces/category-type';
import {environment} from '../../../../../../environments/environment';

@Component({
  selector: 'app-branch-category-item',
  templateUrl: './branch-category-item.component.html',
  styleUrls: ['./branch-category-item.component.scss'],
})
export class BranchCategoryItemComponent implements OnInit {
  @Input() set _category(data: CategoryType) {
    this.category = data;
  }
  category: CategoryType;
  apiUrl = environment.apiUrl;

  constructor() { }

  ngOnInit() {}

}
