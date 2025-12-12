import { Injectable } from '@angular/core';
import {AlertController} from '@ionic/angular';
import {Router} from '@angular/router';

@Injectable()
export class AlertService {

  constructor(
      public alertController: AlertController,
      private router: Router
  ) { }

  async error(message) {
    const alert = await this.alertController.create({
      cssClass: 'myAlert error',
      mode: 'md',
      header: message,
      buttons: ['Ok']
    });

    await alert.present();
  }

  async alert(message) {
    const alert = await this.alertController.create({
      cssClass: 'myAlert custom-alert',
      mode: 'md',
      message,
      buttons: ['Ok']
    });
    await alert.present();
  }

  async addressNotFoundAlert() {
    const alert = await this.alertController.create({
      cssClass: 'myCartModal',
      mode: 'md',
      backdropDismiss: false,
      message: `<hr><span>Please add your address or activate GPS ot show our partner markets around your area</span>`,
      buttons: [
        {
          text: 'Add Address',
          handler: () => {
            this.router.navigate(['/profile/address']);
          }
        }
      ]
    });
    await alert.present();
  }

}
