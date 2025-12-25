import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule], // 👈 أهم سطر
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
})
export class Contact {

  formData = {
    name: '',
    email: '',
    message: ''
  };

  submitForm() {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      alert('Please fill all fields!');
      return;
    }

    console.log(this.formData);
    alert('Message sent successfully!');

    // reset form
    this.formData = {
      name: '',
      email: '',
      message: ''
    };
  }
}
