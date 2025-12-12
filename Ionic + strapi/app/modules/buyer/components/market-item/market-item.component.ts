import {Component, Input, OnInit} from '@angular/core';
import {Market} from '../../../../interfacces/market';
import {environment} from '../../../../../environments/environment';

@Component({
  selector: 'app-market-item',
  templateUrl: './market-item.component.html',
  styleUrls: ['./market-item.component.scss'],
})
export class MarketItemComponent implements OnInit {
  @Input() data: Market;
  @Input() link: string;
  apiUrl = environment.apiUrl;

  constructor() { }

  ngOnInit() {
  }

}
