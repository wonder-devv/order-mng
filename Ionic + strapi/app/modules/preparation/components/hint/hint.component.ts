import { Component, OnInit } from '@angular/core';
import {AlertService} from '../../../../services/alert.service';

@Component({
  selector: 'app-hint',
  templateUrl: './hint.component.html',
  styleUrls: ['./hint.component.scss'],
})
export class HintComponent implements OnInit {

  constructor(private alertService: AlertService) { }

  ngOnInit() {}

  info() {
    this.alertService.alert(`Our mission is also to make life easier for the older people (from 70 years) and disabled people. Social members can register with the PickAll network.
    <br/> <br/>
    PickAll covers the transaction costs and the Volunteer-Pickers your delivery costs.
    <br/> <br/>
    What do you need to register?
    <br/>
    You are older than 70 years or have physical limitations. You will have to prove this by uploading a document or ID while registration.
    `);
  }
}
