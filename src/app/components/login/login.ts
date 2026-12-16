import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Common } from '../../services/common';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

  logincredentials = {
    username: '',
    password: ''
  };

  Router = inject(Router);
  commonserice = inject(Common);

  onLogin() {
    if (this.logincredentials.username == 'admin' && this.logincredentials.password == '1234') {
      //this.Router.navigate(['/status']);
      localStorage.setItem('enquiryManagementLoggedIn', 'admin');
      this.commonserice.$onlogin.next();
      this.Router.navigateByUrl('/status');
    } else {
      alert('Invalid username or password'); 
    }
  }
}
