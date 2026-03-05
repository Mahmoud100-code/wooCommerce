import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  email = '';
  subscribed = false;

  subscribe(): void {
    if (this.email.includes('@')) {
      this.subscribed = true;
      this.email = '';
    }
  }
}
