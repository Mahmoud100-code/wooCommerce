import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  form = { name: '', email: '', subject: '', message: '' };
  submitted = false;

  submit(): void {
    if (this.form.name && this.form.email && this.form.message) {
      this.submitted = true;
    }
  }
}
