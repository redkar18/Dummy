import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome-phase',
  templateUrl: './welcome-phase.component.html',
  styleUrls: ['./welcome-phase.component.css']
})
export class WelcomePhaseComponent {

  private router: Router;

  constructor(router: Router) {
    this.router = router;
  }

  moveToPhase3() {
    this.router.navigate(['/confession']);
  }
}
