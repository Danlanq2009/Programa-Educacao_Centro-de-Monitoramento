import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    const salvo = localStorage.getItem('temaEscuro');
    if (salvo === 'true') {
      document.documentElement.classList.add('ion-palette-dark');
    }
  }
}
