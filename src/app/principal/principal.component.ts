import { NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [NgIf],
  templateUrl: './principal.component.html',
  styleUrls: ['./principal.component.scss']
})
export class PrincipalComponent {
   buttonTransform = 'translate(0, 0)';
  showModal = false;

  openModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  handleNoHover(event: MouseEvent): void {
    // Calcula la distancia desde el centro del botón
    const button = event.target as HTMLElement;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Si el mouse está cerca del centro, mueve el botón
    if (Math.abs(event.clientX - centerX) < 30 && Math.abs(event.clientY - centerY) < 30) {
      const angle = Math.random() * Math.PI * 2;
      const distance = 100 + Math.random() * 100;

      this.buttonTransform = `translate(
        ${Math.cos(angle) * distance}px,
        ${Math.sin(angle) * distance}px
      )`;
    }
  }

  handleNoLeave(): void {
    this.buttonTransform = 'translate(0, 0)';
  }

}
