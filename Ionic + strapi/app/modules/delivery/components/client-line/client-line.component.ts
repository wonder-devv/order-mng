import {Component, Input, OnInit} from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-client-line',
  templateUrl: './client-line.component.html',
  styleUrls: ['./client-line.component.scss'],
})
export class ClientLineComponent implements OnInit {
  @Input() noControls = false;
  @Input() set dataSourse (val) {
      this.updateData(val);
  }

  avatar: string;
  clientName: string;
  phone: string;
  chat: any;


  constructor() { }

  ngOnInit() {}

  updateData(val) {
    this.avatar = val.avatar ? `${environment.apiUrl}${val.avatar}` : 'assets/img/not_found.png';
    this.clientName = val.name;
    this.phone = val.phone;
    this.chat = val.chat;
  }

  onCall() {
    if(!this.phone) {
      console.log('not call!');
      return
    }
  }

}
