import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-help',
  templateUrl: './help.component.html',
  styleUrls: ['./help.component.scss'],
})
export class HelpComponent implements OnInit {
  isSupport = false;
  isFaq = false;

  constructor(public router: Router) { }

  ngOnInit() {}

  openContactSupport() {
    this.isSupport = true;
    this.isFaq = false;
  }

  select() {
    this.router.navigate(['profile/problem']);
  }
}
