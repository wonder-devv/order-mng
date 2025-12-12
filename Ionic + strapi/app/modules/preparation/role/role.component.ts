import { Component, OnInit } from '@angular/core';
import { Storage } from '@ionic/storage';

@Component({
  selector: 'app-role',
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.scss'],
})
export class RoleComponent implements OnInit {
  isRole = true;

  constructor(private storage: Storage) { }

  ngOnInit() {}

  chooseRole(data: 'buyer' | 'picker' | 'volunteer' | 'partner') {
    this.storage.set('role', data);
  }

  socialMember(isMember = false) {
    this.storage.set('social_member', isMember);
  }
}
