import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Import Router

@Component({
  selector: 'app-turbulence-gate',
  templateUrl: './turbulence-gate.component.html',
  styleUrl: './turbulence-gate.component.css'
})
export class TurbulenceGateComponent {
  constructor(private router: Router) { }

  birthDay: number | null = null;
  birthMonth = '';

  showBirthdayError = false;
  isTurbulent = false;
  wrongAttempts = 0;

  // This tells the parent/page that verification succeeded.
  // Replace this with your own navigation logic.
  accessGranted = false;

  verifyBirthday() {
    if (this.birthDay === 18 && this.birthMonth === 'March') {
      this.showBirthdayError = false;
      this.isTurbulent = false;
      this.wrongAttempts = 0;
      this.router.navigate(['/welcome']);
    } else {
      this.wrongAttempts++;
      this.showBirthdayError = true;
      this.isTurbulent = true;
      // We REMOVED the setTimeout here so the warning persists
    }
  }

  resetBirthdayAttempts() {

    this.birthDay = null;
    this.birthMonth = '';

    this.showBirthdayError = false;
    this.isTurbulent = false;

    this.wrongAttempts = 0;

  }

}
