import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

import { PlaywrightService } from '../playwright.service';

@Component({
  selector: 'app-dash',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dash.component.html',
  styleUrl: './dash.component.scss',
})
export class DashComponent {
  cenarios = [{ name: 'Verificar Imagem', folder: 'verificar-imagem' }];

  output = signal<string>('');

  constructor(private service: PlaywrightService) {}

  run(scenario: string) {
    this.output.set(`Executando ${scenario}...`);
    this.service.runScenario(scenario).subscribe((res) => {
      this.output.set(JSON.stringify(res, null, 2));
    });
  }

  openUI() {
    this.output.set('Abrindo Playwright UI...');
    this.service.openUI().subscribe((res) => {
      this.output.set(JSON.stringify(res, null, 2));
    });
  }
}
