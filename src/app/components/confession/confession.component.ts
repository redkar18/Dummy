import { Component } from '@angular/core';
import confetti from 'canvas-confetti'; // Import the library

@Component({
  selector: 'app-confession',
  templateUrl: './confession.component.html',
  styleUrl: './confession.component.css'
})
export class ConfessionComponent {
  currentStep = 1;
  showCelebration = false;

  nextStep() {
    if (this.currentStep < 4) {
      this.currentStep++;
    }
  }

  // Inside your ConfessionComponent class
  celebrate() {
    this.currentStep = 4;

    const end = Date.now() + 15 * 1000;
    const colors = ['#fb7185', '#ffffff'];

    // Use an arrow function so 'this' or scope issues don't occur
    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame(); // Start the animation
  }
}
