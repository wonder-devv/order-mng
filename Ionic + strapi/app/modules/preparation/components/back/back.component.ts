import {Component, Input, OnInit} from '@angular/core';

@Component({
  selector: 'app-back',
  templateUrl: './back.component.html',
  styleUrls: ['./back.component.scss'],
})
export class BackComponent implements OnInit {
  @Input() tagStyle: 'green' | 'yellow' | 'yellowLight' = null;

  constructor() { }

  ngOnInit() {}

}
