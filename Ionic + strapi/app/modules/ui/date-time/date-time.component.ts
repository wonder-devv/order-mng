import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import * as moment from 'moment';

@Component({
  selector: 'app-date-time',
  templateUrl: './date-time.component.html',
  styleUrls: ['./date-time.component.scss'],
})
export class DateTimeComponent implements OnInit {
  @Output() data = new EventEmitter();
  times = [];
  dates = [];
  value;
  date;

  constructor() { }

  ngOnInit() {
    this.timeInit();
    this.dateInit();
  }

  dateInit() {
    this.dates = [{
        date: moment().format(),
        label: moment().format('[Today], DD/MM'),
      }];

    for (const i of [1, 2, 3, 4, 5, 6, 7]) {
      this.dates.push({
            date: moment().add(i, 'days').format(),
            label: moment().add(i, 'days').format('ddd, DD/MM'),
          });
    }
  }

  timeInit() {
    const now = moment().hour(8);
    const evening  = moment().hour(20);
    const hours = Array.from({
          length: 48
        }, (_, hour) => moment({
          hour: Math.floor(hour / 2),
          minutes: (hour % 2 === 0 ? 0 : 30)
        })
    );

    this.times = hours.filter(item => (item > now) && (item <= evening) );
  }

  dateSelected(e, time) {
    time.open();
    this.date = e;
  }

  select(date) {
    date.open();
  }

  timeSelected(e) {
    this.value = moment(this.date.date).set({h: e._i.hour, m: e._i.minutes});
    this.data.emit(this.value.toISOString());
  }
}
