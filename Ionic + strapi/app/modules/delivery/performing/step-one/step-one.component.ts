import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';
import { Order } from 'src/app/interfacces/order';


@Component({
  selector: 'app-step-one',
  templateUrl: './step-one.component.html',
  styleUrls: ['./step-one.component.scss'],
})
export class StepOneComponent implements OnInit {

  avatar: string;
  clientName: string;

  constructor(private storage: Storage) { }

  ngOnInit() {
  }


}
