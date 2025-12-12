import {Component, Input, OnInit} from '@angular/core';
import {environment} from '../../../../../environments/environment';
import {Category} from '../../../../interfacces/category';

@Component({
  selector: 'app-category-item',
  templateUrl: './category-item.component.html',
  styleUrls: ['./category-item.component.scss'],
})
export class CategoryItemComponent implements OnInit {
  @Input() data: Category = null;
  @Input() link: string;
  apiUrl = environment.apiUrl;

  constructor() { }

  ngOnInit() {
  }

}
