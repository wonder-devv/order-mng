import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {
  @Input() placeholder = 'Search';
  @Input() set value(v) {
    this.inputValue = v;
  }
  @Output() data = new EventEmitter<string>();
  inputValue: string;

  constructor() { }

  ngOnInit() {}

  onKey() {
    this.data.emit(this.inputValue);
  }
}
