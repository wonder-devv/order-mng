import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent implements OnInit {
  categoryData = [];
  id = null;
  title: string;

  constructor(private storage: Storage,
              private route: ActivatedRoute) { }

  ngOnInit() {
    this.getList();
  }

  getList() {
    this.storage.get('categories').then(data => {
      if (data) {
        this.id = this.route.snapshot.paramMap.get('id');
        this.categoryData = data.filter(item => item.category_types.id === Number(this.id));
        this.title = this.categoryData[0].category_types.title;
      } else {
        setTimeout(() => this.getList(), 1000);
      }
    });
  }
}
