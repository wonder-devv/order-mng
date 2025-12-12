import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {fromEvent, SubscriptionLike} from 'rxjs';
import {map} from 'rxjs/operators';
import {NavigationEnd, NavigationStart, Router} from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
})
export class TabsComponent implements OnInit, OnDestroy {
  @Input() type = 'market';

  smallHeight = false;
  sub: SubscriptionLike;

  constructor(router: Router) {
    router.events.forEach((e) => {
      if (e instanceof NavigationStart) {this.remove(); }
      if (e instanceof NavigationEnd) {this.heightToggle(); }
    });
  }

  ngOnInit() {
    this.heightToggle();
  }

  heightToggle() {
    const el = document.getElementsByClassName('wrap');
    this.sub = fromEvent(el, 'scroll')
        .pipe(map(event => (event.target as HTMLDivElement).scrollTop))
        .subscribe(val => this.smallHeight = val >= 10);

  }

  remove() {
    if (this.sub) {
      this.sub.unsubscribe();
      this.sub = null;
    }
  }

  ngOnDestroy() {
    this.remove();
  }
}
