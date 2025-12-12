import { Component, OnInit } from '@angular/core';
import {animationFrameScheduler, fromEvent} from 'rxjs';
import {map, subscribeOn, switchMap, takeUntil, timeout} from 'rxjs/operators';

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.scss'],
})
export class OrderDetailComponent implements OnInit {
  el: HTMLDivElement;
  opened = false;

  constructor() { }

  ngOnInit() {
    this.draggable();
  }

  draggable() {
    this.el = document.querySelector<HTMLDivElement>('.draggable');

    const mousedown$ = fromEvent<TouchEvent>(this.el, 'touchstart');
    const mousemove$ = fromEvent<TouchEvent>(document, 'touchmove');
    const mouseup$ = fromEvent<TouchEvent>(this.el, 'touchend');

    const drag$ = mousedown$.pipe(
        switchMap((start) => {
              return mousemove$.pipe(map(move => {
                    move.preventDefault();
                    this.el.parentElement.style.transition = '0s';
                    let value = move.changedTouches[0].clientY - start.changedTouches[0].radiusY;
                    value = value < 70 ? 70 : value;
                    value = value > window.innerHeight - 78 ? window.innerHeight - 78 : value;

                    return { top: value};
                  }),
                  takeUntil(mouseup$));
            }));

    drag$.pipe(subscribeOn(animationFrameScheduler)).subscribe(pos => {
      this.el.parentElement.style.top = `${pos.top}px`;
    });

    mouseup$.subscribe(e => {
      const isSwiped = e.changedTouches[0].clientY < window.innerHeight - 200;
      this.el.parentElement.style.top = isSwiped ? '70px' : 'calc(100% - 78px)';
      this.el.parentElement.style.transition = '.3s';
      this.opened = isSwiped;
    });
  }

}
