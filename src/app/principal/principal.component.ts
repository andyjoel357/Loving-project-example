import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-principal',
  imports: [NgStyle],
  templateUrl: './principal.component.html',
  styleUrl: './principal.component.scss'
})
export class PrincipalComponent {
  noButtonStyle = { transform: 'translate(0, 0)' };

  handleYesClick(): void {
    alert('¡Sabía que dirías que sí! ❤');
  }

  handleNoHover(event: MouseEvent): void {
    const directions = [-100, -80, -60, 60, 80, 100];
    this.noButtonStyle = {
      transform: `translate(${directions[Math.floor(Math.random() * directions.length)]}px,
                  ${directions[Math.floor(Math.random() * directions.length)]}px)`
    };
  }

  handleNoLeave(): void {
    this.noButtonStyle = { transform: 'translate(0, 0)' };
  }
}
