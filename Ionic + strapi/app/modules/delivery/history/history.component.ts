import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss'],
})
export class HistoryComponent implements OnInit {
  selectedTab = 'current';

  constructor() { }

  ngOnInit() {}

  segmentChanged(e) {
    this.selectedTab = e.detail.value;
  }
}
