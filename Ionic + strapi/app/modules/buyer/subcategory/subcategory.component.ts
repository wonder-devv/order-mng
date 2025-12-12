import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-subcategory',
  templateUrl: './subcategory.component.html',
  styleUrls: ['./subcategory.component.scss'],
})
export class SubcategoryComponent implements OnInit {
  categoryData = [];
  title: string;
  category;

  constructor(private storage: Storage,
              private route: ActivatedRoute) { }

  ngOnInit() {
    this.getList();
  }

  getList() {
    this.storage.get('categories').then(data => {
      if (data) {
        const id = this.route.snapshot.paramMap.get('id_s');
        data = data.find(item => item.id === Number(id));

        this.categoryData = data.subcategories;
        this.title = data.title;
        this.category = {title: data.category_types.title, id: data.id};
      } else{
        setTimeout(() => this.getList(), 1000);
      }
    });
  }

}
