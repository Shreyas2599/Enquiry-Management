import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Common } from './services/common';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  loggedusername: String = '';
  commonservice = inject(Common);

  constructor() {
    this.readloggeduserdata();
    this.commonservice.$onlogin.subscribe({
      next: () => {
        this.readloggeduserdata();
      }
    });
  }

  readloggeduserdata() {
    const local = localStorage.getItem('enquiryManagementLoggedIn');
    if (local != null) {
      this.loggedusername = local;
    }
  }
}
